import dotenv from "dotenv";
dotenv.config();

import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!, {
  ssl: { rejectUnauthorized: false }
});

async function checkTable() {
  try {
    // 테이블 구조 확인
    const columns = await client`
      SELECT column_name, data_type, is_nullable 
      FROM information_schema.columns 
      WHERE table_name = 'temp_reisure'
      ORDER BY ordinal_position;
    `;
    
    console.log("temp_reisure 테이블 구조:");
    console.table(columns);
    
    // 데이터 개수 확인
    const count = await client`SELECT COUNT(*) as count FROM temp_reisure`;
    console.log(`\n데이터 개수: ${count[0].count}개`);
    
    // 첫 번째 행 확인
    const sample = await client`SELECT * FROM temp_reisure LIMIT 1`;
    if (sample.length > 0) {
      console.log("\n샘플 데이터:");
      console.log(sample[0]);
    }
    
  } catch (error) {
    console.error("오류:", error);
  } finally {
    await client.end();
  }
}

checkTable();