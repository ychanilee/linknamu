import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="rise flex flex-col items-center text-center">
      <div className="rounded-full bg-card p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] ring-1 ring-line">
        <Image
          src={profile.avatar}
          alt={`${profile.name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="size-24 rounded-full object-cover sm:size-28"
        />
      </div>
      <h1 className="mt-5 text-[22px] font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-1.5 max-w-xs text-[15px] leading-relaxed text-muted text-balance">{profile.bio}</p>
    </header>
  );
}
