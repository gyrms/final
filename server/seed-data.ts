import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { tempReisure } from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const client = postgres(process.env.DATABASE_URL, {
  ssl: { rejectUnauthorized: false }
});
const db = drizzle(client);

const samplePlaces = [
  {
    id: 1,
    name: "모던 커피 라운지",
    category: "카페",
    address: "서울시 강남구 테헤란로 123",
    lat: 37.4979,
    lon: 127.0276,
    rating: 4.8,
    reviewCount: 234,
    description: "아늑한 분위기의 모던한 카페입니다",
    cost: "$$",
    isIndoor: "true",
    image: "/assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png"
  },
  {
    id: 2,
    name: "서울 스포츠 클럽",
    category: "레저",
    address: "서울시 강남구 역삼동 456",
    lat: 37.4999,
    lon: 127.0356,
    rating: 4.7,
    reviewCount: 189,
    description: "다양한 액티비티를 즐길 수 있는 실내 스포츠 센터",
    cost: "$$$",
    isIndoor: "true",
    image: "/assets/generated_images/Indoor_leisure_sports_center_0302f49b.png"
  },
  {
    id: 3,
    name: "전통 궁궐 정원",
    category: "관광지",
    address: "서울시 종로구 세종로 789",
    lat: 37.5759,
    lon: 126.9769,
    rating: 4.9,
    reviewCount: 567,
    description: "역사와 자연이 어우러진 아름다운 관광 명소",
    cost: "$",
    isIndoor: "false",
    image: "/assets/generated_images/Korean_tourism_landmark_c83f4d59.png"
  },
  {
    id: 4,
    name: "프리미엄 다이닝",
    category: "식당",
    address: "서울시 강남구 청담동 321",
    lat: 37.5219,
    lon: 127.0411,
    rating: 4.6,
    reviewCount: 312,
    description: "고급스러운 분위기의 파인 다이닝 레스토랑",
    cost: "$$$$",
    isIndoor: "true",
    image: "/assets/generated_images/Upscale_restaurant_interior_5ca51b93.png"
  },
  {
    id: 5,
    name: "현대 미술관",
    category: "관광지",
    address: "서울시 중구 소공동 654",
    lat: 37.5636,
    lon: 126.9784,
    rating: 4.7,
    reviewCount: 423,
    description: "현대 예술 작품을 감상할 수 있는 갤러리",
    cost: "$$",
    isIndoor: "true",
    image: "/assets/generated_images/Modern_art_gallery_space_ca22d580.png"
  }
];

async function seedData() {
  try {
    console.log("데이터베이스에 샘플 데이터를 추가하는 중...");
    
    // 기존 데이터 삭제 (선택사항)
    // await db.delete(tempReisure);
    
    // 새 데이터 삽입
    await db.insert(tempReisure).values(samplePlaces).onConflictDoNothing();
    
    console.log("샘플 데이터가 성공적으로 추가되었습니다!");
    
    // 데이터 확인
    const result = await db.select().from(tempReisure);
    console.log(`총 ${result.length}개의 장소가 데이터베이스에 있습니다.`);
    
  } catch (error) {
    console.error("데이터 추가 중 오류 발생:", error);
  } finally {
    await client.end();
  }
}

seedData();