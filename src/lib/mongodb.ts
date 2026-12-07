import { MongoClient, type Db } from "mongodb";

// 개발 모드에서는 핫 리로드마다 연결이 새로 생기지 않도록 전역에 캐시한다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인하세요.");
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      // DB에 연결할 수 없을 때 요청이 오래 멈추지 않도록 짧게 잡는다.
      serverSelectionTimeoutMS: 5000,
    });
    globalForMongo._mongoClientPromise = client.connect().catch((error) => {
      // 연결에 실패하면 캐시를 비워서 다음 요청에서 다시 시도하게 한다.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** 연결은 처음 호출될 때 만든다(import만으로는 연결하지 않음). */
export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(process.env.MONGODB_DB);
}
