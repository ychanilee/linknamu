import { after, type NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// 링크 카드 클릭 → 클릭 수를 기록하고 실제 URL로 이동시킨다.
export async function GET(request: NextRequest, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);

  if (!link) {
    return Response.redirect(new URL("/", request.url), 302);
  }

  // 응답(이동)을 먼저 보내고, 기록은 그 뒤에 처리한다.
  // DB 연결에 실패해도 사용자는 정상적으로 이동한다.
  after(async () => {
    try {
      await recordClick(link.id);
    } catch (error) {
      console.error(`[clicks] '${link.id}' 클릭 기록 실패:`, error);
    }
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: link.url,
      // 브라우저·CDN이 이동 응답을 캐시하면 다음 클릭이 집계되지 않는다.
      "Cache-Control": "no-store",
    },
  });
}
