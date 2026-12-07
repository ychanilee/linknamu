import type { LinkItem } from "@/data/profile";
import { LinkIcon } from "@/components/LinkIcon";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    // next/link가 아닌 <a>를 쓴다: /go/[id]는 외부로 이동하는 경로라 미리 가져오면(prefetch) 안 된다.
    <a
      href={`/go/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-line bg-card px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
        <LinkIcon name={link.icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="block truncate text-sm text-muted">{link.description}</span>
        )}
      </span>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
      >
        <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
