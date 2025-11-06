import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { type User, type InsertUser, users, tbSpot, type TbSpot } from "@shared/schema";
import { eq, sql, inArray, and } from "drizzle-orm";
import { randomUUID } from "crypto";

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required");
}

const client = postgres(process.env.DATABASE_URL, {
    ssl: { rejectUnauthorized: false }
});
const db = drizzle(client);

export interface RecommendationParams {
    category?: string;
    userLat: number;
    userLng: number;
    weatherType: string;
    staminaLevel: number;
    emotionState: string;
    interestTags: string[];
    limit?: number;
}

export interface IStorage {
    getUser(id: string): Promise<User | undefined>;
    getUserByUsername(username: string): Promise<User | undefined>;
    createUser(user: InsertUser): Promise<User>;
    getNearbyPlaces(lat: number, lon: number, limit: number): Promise<TbSpot[]>;
    getSpotsByFilters(activityLevel?: string, region?: string, categories?: string[], limit?: number, offset?: number): Promise<TbSpot[]>;
    getRecommendedSpots(params: RecommendationParams): Promise<any[]>;
}

export class PostgresStorage implements IStorage {
    async getUser(id: string): Promise<User | undefined> {
        const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
        return result[0];
    }

    async getUserByUsername(username: string): Promise<User | undefined> {
        const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
        return result[0];
    }

    async createUser(insertUser: InsertUser): Promise<User> {
        const id = randomUUID();
        const user: User = { ...insertUser, id };
        const result = await db.insert(users).values(user).returning();
        return result[0];
    }

    async getNearbyPlaces(lat: number, lon: number, limit: number): Promise<TbSpot[]> {
        console.log('\n=== Nearby Places Query ===');
        console.log('lat:', lat, 'lon:', lon, 'limit:', limit);
        console.log('SELECT * FROM tb_spot');
        console.log(`ORDER BY SQRT(POWER(latitude - ${lat}, 2) + POWER(longitude - ${lon}, 2))`);
        console.log(`LIMIT ${limit}`);
        console.log('==========================\n');

        const result = await db
            .select()
            .from(tbSpot)
            .orderBy(
                sql`SQRT(POWER(${tbSpot.latitude} - ${lat}, 2) + POWER(${tbSpot.longitude} - ${lon}, 2))`
            )
            .limit(limit);

        console.log(`Nearby query result: ${result.length} rows returned\n`);
        return result;
    }

    async getSpotsByFilters(activityLevel?: string, region?: string, categories?: string[], limit = 10, offset = 0): Promise<TbSpot[]> {
        console.log('\n=== DB Query Parameters ===');
        console.log('activityLevel:', activityLevel);
        console.log('region:', region);
        console.log('categories:', categories);
        console.log('limit:', limit);
        console.log('offset:', offset);

        let query = db.select().from(tbSpot);
        const conditions = [];

        if (activityLevel) {
            conditions.push(eq(tbSpot.activityLevel, activityLevel));
        }

        if (region) {
            conditions.push(sql`${tbSpot.address} LIKE ${'%' + region + '%'}`);
        }

        if (categories && categories.length > 0) {
            conditions.push(inArray(tbSpot.category, categories));
        }

        if (conditions.length > 0) {
            query = query.where(and(...conditions));
        }

        console.log('\n=== Generated SQL Query ===');
        console.log('SELECT * FROM tb_spot');
        if (conditions.length > 0) {
            const whereConditions = [];
            if (activityLevel) whereConditions.push(`activity_level = '${activityLevel}'`);
            if (region) whereConditions.push(`address LIKE '%${region}%'`);
            if (categories && categories.length > 0) whereConditions.push(`category IN (${categories.map(c => `'${c}'`).join(', ')})`);
            console.log('WHERE', whereConditions.join(' AND '));
        }
        console.log(`LIMIT ${limit} OFFSET ${offset}`);
        console.log('========================\n');

        const result = await query.limit(limit).offset(offset);
        console.log(`Query result: ${result.length} rows returned\n`);
        return result;
    }

    async getRecommendedSpots(params: RecommendationParams): Promise<any[]> {
        const { category, userLat, userLng, weatherType, staminaLevel, emotionState, interestTags, limit = 10 } = params;

        console.log('\n=== AI 추천 쿼리 실행 ===');
        console.log('Parameters:', {
            ...params,
            interestTags: interestTags.length > 0 ? `ARRAY[${interestTags.map(tag => `'${tag}'`).join(', ')}]` : 'ARRAY[]'
        });

        const query = sql`
            WITH user_input AS (
                SELECT
                    'SHOW'::VARCHAR(30) AS category,
                    37.5665::DECIMAL(10,6) AS user_lat,
                    126.9780::DECIMAL(10,6) AS user_lng,
                    'RAIN'::VARCHAR(20) AS weather_type,
                    'COLD'::VARCHAR(20) AS temperature_level,
                    40::INTEGER AS stamina_level,
                    'DEPRESSED'::VARCHAR(20) AS emotion_state,
                    ARRAY['AESTHETIC_CAFE', 'VIEW_CAFE']::VARCHAR[] AS interest_tags
                ),
-- 기본 필터링 및 점수 계산
                scored_spots AS (
            SELECT
                s.spot_id,
                s.spot_name,
                s.category,
                s.address,
                s.summary,
                s.latitude,
                s.longitude,
                s.is_indoor,
                s.activity_level,
                s.rating_avg,
                s.price,
                s.image_url,
                ui.emotion_state,
                ui.interest_tags,
                -- 거리 계산
                (6371 * acos(
                cos(radians(ui.user_lat)) * cos(radians(s.latitude)) *
                cos(radians(s.longitude) - radians(ui.user_lng)) +
                sin(radians(ui.user_lat)) * sin(radians(s.latitude))
                )) AS distance_km,
                -- 거리 점수 (0-1)
                GREATEST(0, 1 - ((6371 * acos(
                cos(radians(ui.user_lat)) * cos(radians(s.latitude)) *
                cos(radians(s.longitude) - radians(ui.user_lng)) +
                sin(radians(ui.user_lat)) * sin(radians(s.latitude))
                )) / 5.0)) AS distance_score,
                -- 날씨 점수
                COALESCE(
                (wc.indoor_bonus * CASE WHEN s.is_indoor = 'Y' THEN 1 ELSE 0 END +
                wc.outdoor_bonus * CASE WHEN s.is_indoor = 'N' THEN 1 ELSE 0 END) *
                wc.influence_coefficient,
                0
                ) AS weather_score,
                -- 체력 점수
                CASE
                WHEN ui.stamina_level BETWEEN 1 AND 30 AND s.activity_level = 'LOW' THEN 0.2
                WHEN ui.stamina_level BETWEEN 1 AND 30 AND s.activity_level = 'MEDIUM' THEN 0.1
                WHEN ui.stamina_level BETWEEN 1 AND 30 AND s.activity_level = 'HIGH' THEN -0.4
                WHEN ui.stamina_level BETWEEN 31 AND 70 AND s.activity_level = 'LOW' THEN 0.0
                WHEN ui.stamina_level BETWEEN 31 AND 70 AND s.activity_level = 'MEDIUM' THEN 0.2
                WHEN ui.stamina_level BETWEEN 31 AND 70 AND s.activity_level = 'HIGH' THEN 0.1
                WHEN ui.stamina_level BETWEEN 71 AND 100 AND s.activity_level = 'LOW' THEN -0.1
                WHEN ui.stamina_level BETWEEN 71 AND 100 AND s.activity_level = 'MEDIUM' THEN 0.1
                WHEN ui.stamina_level BETWEEN 71 AND 100 AND s.activity_level = 'HIGH' THEN 0.4
                ELSE 0
                END *
                CASE s.category
                WHEN 'LEISURE' THEN 1.5
                WHEN 'TOURIST' THEN 1.0
                WHEN 'CAFE' THEN 0.5
                WHEN 'RESTAURANT' THEN 0.3
                WHEN 'SHOW' THEN 0.2
                ELSE 1.0
                END AS stamina_score,
                -- 감정 점수
                CASE ui.emotion_state
                WHEN 'EXCITED' THEN 0.4
                WHEN 'THRILLED' THEN 0.4
                WHEN 'CONFUSED' THEN 0.3
                WHEN 'CALM' THEN 0.4
                WHEN 'DEPRESSED' THEN 0.4
                WHEN 'ANGRY' THEN 0.4
                WHEN 'TIMID' THEN 0.3
                WHEN 'BORED' THEN 0.4
                ELSE 0
                END + COALESCE(ec.bonus_weight, 0) AS emotion_score
            FROM TB_SPOT s
                CROSS JOIN user_input ui
                LEFT JOIN TB_WEATHER_CATEGORY wc ON (
                wc.weather_type = ui.weather_type AND
                wc.temperature_level = ui.temperature_level AND
                wc.category = s.category
                )
                LEFT JOIN TB_EMOTION_CATEGORY ec ON (
                ec.emotion_code = ui.emotion_state AND
                ec.category = s.category
                )
            WHERE s.category = ui.category
              AND (6371 * acos(
                cos(radians(ui.user_lat)) * cos(radians(s.latitude)) *
                cos(radians(s.longitude) - radians(ui.user_lng)) +
                sin(radians(ui.user_lat)) * sin(radians(s.latitude))
                )) <= 5.0
              AND NOT (ui.stamina_level BETWEEN 1 AND 30 AND s.activity_level = 'HIGH')
                ),
-- 관심 태그 점수 추가
                final_scores AS (
            SELECT
                ss.*,
                -- 관심 태그 점수
                COALESCE(
                (SELECT
                AVG(
                t.base_weight +
                CASE WHEN ss.emotion_state = ANY(string_to_array(t.related_emotions, ','))
                THEN 0.1 ELSE 0 END
                )
                FROM TB_SPOT_TAG st
                JOIN TB_TAG t ON st.tag_code = t.tag_code
                WHERE st.spot_id = ss.spot_id
                AND t.tag_code = ANY(ss.interest_tags)
                ), 0
                ) AS interest_score
            FROM scored_spots ss
                )
-- 최종 결과
            SELECT
                ROW_NUMBER() OVER (ORDER BY 
        (distance_score * 0.20 + weather_score * 0.15 + stamina_score * 0.10 + 
         emotion_score * 0.25 + interest_score * 0.25) DESC, 
        distance_km ASC, rating_avg DESC
    ) AS rank,
                spot_name,
                category,
                ROUND(distance_km::NUMERIC, 1) AS distance_km,
                ROUND((distance_score * 0.20 + weather_score * 0.15 + stamina_score * 0.10 +
                       emotion_score * 0.25 + interest_score * 0.25)::NUMERIC, 3) AS final_score,
                rating_avg,
                price,
                address,
                summary,
                image_url,
                -- 점수 상세
                JSON_BUILD_OBJECT(
                        'distance', ROUND(distance_score::NUMERIC, 3),
                        'weather', ROUND(weather_score::NUMERIC, 3),
                        'stamina', ROUND(stamina_score::NUMERIC, 3),
                        'emotion', ROUND(emotion_score::NUMERIC, 3),
                        'interest', ROUND(interest_score::NUMERIC, 3)
                ) AS score_breakdown,
                -- 매칭된 태그
                (SELECT ARRAY_AGG(t.tag_name)
                 FROM TB_SPOT_TAG st
                          JOIN TB_TAG t ON st.tag_code = t.tag_code
                 WHERE st.spot_id = fs.spot_id
                   AND t.tag_code = ANY(fs.interest_tags)
                ) AS matched_tags
            FROM final_scores fs
            WHERE (distance_score * 0.20 + weather_score * 0.15 + stamina_score * 0.10 +
                   emotion_score * 0.25 + interest_score * 0.25) > 0.1
            ORDER BY final_score DESC, distance_km ASC, rating_avg DESC
                LIMIT 10;
    `;


        const result = await db.execute(query);
        console.log(`AI 추천 쿼리 결과: ${result.length} rows returned\n`);

        return result;
    }
}

export const storage = new PostgresStorage();