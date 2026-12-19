export type Category = "robotics" | "software" | "ai";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "code" | "paper" | "3d" | "video";
};

export type Photo = { src: string; alt: string; caption?: string };

export type Project = {
  id: string;
  title: string;
  categories: Category[];
  /** 1..6 shows the project on the homepage in that order */
  featured?: number | null;
  badge?: string | null;
  context: string;
  role: string;
  summary: string;
  stack: string[];
  cover: { src: string; alt: string } | null;
  links: ProjectLink[];
  /** false: the card links straight to links[0] and there is no case-study page */
  caseStudy?: false;
  overview?: string;
  problem?: string;
  contributions?: string[];
  system?: { title: string; text: string }[];
  results?: string[];
  gallery?: Photo[];
  embed?: { src: string; title: string };
  video?: { src: string; title: string };
};
