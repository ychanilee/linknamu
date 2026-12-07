import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.avatar}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="size-24 rounded-full border-4 border-card object-cover shadow-md sm:size-28"
      />
      <h1 className="mt-4 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-1 text-muted">{profile.bio}</p>
    </header>
  );
}
