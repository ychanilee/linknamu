import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { links } from "@/data/profile";
import { getClickStats, type ClickStat } from "@/lib/clicks";

export const metadata: Metadata = {
  title: "클릭 통계",
  robots: { index: false, follow: false },
};

export default function StatsPage() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-12">
      <Link href="/" className="text-sm text-muted hover:text-accent">
        ← 링크 페이지로
      </Link>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">링크별 클릭 수</h1>

      <Suspense fallback={<StatsSkeleton />}>
        <StatsTable />
      </Suspense>
    </main>
  );
}

async function StatsTable() {
  // 요청마다 최신 값을 읽는다(빌드 시점에 DB에 접근하지 않음).
  await connection();

  let stats: Map<string, ClickStat>;
  try {
    stats = await getClickStats();
  } catch (error) {
    console.error("[stats] 클릭 수 조회 실패:", error);
    return (
      <p className="mt-6 rounded-2xl border border-line bg-card p-5 text-sm text-muted">
        클릭 수를 불러오지 못했어요. <code>.env.local</code>의 <code>MONGODB_URI</code>와 Atlas
        네트워크 접근 설정을 확인해 주세요.
      </p>
    );
  }

  const rows = links
    .map((link) => ({ link, stat: stats.get(link.id) }))
    .sort((a, b) => (b.stat?.count ?? 0) - (a.stat?.count ?? 0));
  const total = rows.reduce((sum, row) => sum + (row.stat?.count ?? 0), 0);
  const dateFormat = new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Asia/Seoul",
  });

  return (
    <>
      <p className="mt-1 text-muted">
        전체 <strong className="text-foreground tabular-nums">{total.toLocaleString("ko-KR")}</strong>회
      </p>
      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
        {rows.map(({ link, stat }) => (
          <li key={link.id} className="flex items-center gap-4 px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{link.title}</p>
              <p className="text-xs text-muted">
                {stat?.lastClickedAt ? `마지막 클릭 ${dateFormat.format(stat.lastClickedAt)}` : "아직 클릭 없음"}
              </p>
            </div>
            <span className="text-lg font-bold tabular-nums">
              {(stat?.count ?? 0).toLocaleString("ko-KR")}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function StatsSkeleton() {
  return (
    <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card" aria-busy="true">
      {links.map((link) => (
        <li key={link.id} className="flex items-center gap-4 px-5 py-4">
          <div className="flex-1">
            <div className="h-4 w-28 animate-pulse rounded bg-line" />
            <div className="mt-2 h-3 w-20 animate-pulse rounded bg-line" />
          </div>
          <div className="h-5 w-8 animate-pulse rounded bg-line" />
        </li>
      ))}
    </ul>
  );
}
