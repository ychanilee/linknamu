// 링크나무 페이지에 표시할 프로필과 링크 목록.
// 이 파일만 수정하면 페이지 내용이 바뀐다.

export type LinkIcon =
  | "github"
  | "instagram"
  | "youtube"
  | "x"
  | "linkedin"
  | "blog"
  | "link";

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID. 한 번 정하면 바꾸지 않는다(바꾸면 집계가 새로 시작됨). */
  id: string;
  title: string;
  url: string;
  icon?: LinkIcon;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 외부 이미지 URL */
  avatar: string;
};

export const profile: Profile = {
  name: "홍길동",
  bio: "웹 개발자 · 글 쓰고 코드 짓는 사람",
  avatar: "/avatar.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/",
    icon: "github",
    description: "오픈소스 프로젝트",
  },
  {
    id: "blog",
    title: "기술 블로그",
    url: "https://velog.io/",
    icon: "blog",
    description: "개발하며 배운 것들",
  },
  {
    id: "instagram",
    title: "Instagram",
    url: "https://www.instagram.com/",
    icon: "instagram",
  },
  {
    id: "youtube",
    title: "YouTube",
    url: "https://www.youtube.com/",
    icon: "youtube",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/",
    icon: "linkedin",
  },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
