import { getDb } from "@/lib/mongodb";

type ClickDoc = {
  _id: string; // 링크 ID
  count: number;
  lastClickedAt: Date;
};

const COLLECTION = "clicks";

/** 링크 클릭 1회를 기록한다. 문서가 없으면 새로 만든다. */
export async function recordClick(linkId: string): Promise<void> {
  const db = await getDb();
  await db
    .collection<ClickDoc>(COLLECTION)
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}

export type ClickStat = { count: number; lastClickedAt: Date | null };

/** 링크 ID별 클릭 수를 돌려준다. */
export async function getClickStats(): Promise<Map<string, ClickStat>> {
  const db = await getDb();
  const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
  return new Map(
    docs.map((doc) => [
      doc._id,
      { count: doc.count, lastClickedAt: doc.lastClickedAt ?? null },
    ]),
  );
}
