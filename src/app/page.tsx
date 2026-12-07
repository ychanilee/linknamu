import type { CSSProperties } from "react";
import { links, profile } from "@/data/profile";
import { ProfileHeader } from "@/components/ProfileHeader";
import { LinkCard } from "@/components/LinkCard";

export default function Home() {
  return (
    <div className="page-glow flex flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col px-6 pt-16 pb-10 sm:pt-24">
        <ProfileHeader profile={profile} />

        <ul className="mt-10 flex flex-col gap-3">
          {links.map((link, i) => (
            <li key={link.id} className="rise" style={{ "--i": i + 2 } as CSSProperties}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-auto pt-16 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            링크나무
          </span>
        </footer>
      </main>
    </div>
  );
}
