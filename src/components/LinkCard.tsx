import type { LinkItem } from "@/data/profile";
import { LinkIcon } from "@/components/LinkIcon";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    // next/link가 아닌 <a>를 쓴다: /go/[id]는 외부로 이동하는 경로라 미리 가져오면(prefetch) 안 된다.
    <a
      href={`/go/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-16 items-center rounded-2xl border border-line bg-card px-14 py-3 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0 active:scale-[0.99]"
    >
      <span className="absolute left-4 flex size-9 items-center justify-center text-foreground/80 transition-colors group-hover:text-accent">
        <LinkIcon name={link.icon} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-medium tracking-tight">{link.title}</span>
        {link.description && (
          <span className="mt-0.5 block truncate text-xs text-muted">{link.description}</span>
        )}
      </span>

      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        aria-hidden="true"
        className="absolute right-5 text-muted opacity-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
