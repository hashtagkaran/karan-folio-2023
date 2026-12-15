export type Link = { label: string; href: string };

export type Social = Link & {
  handle: string;
  kind:
    | "linkedin"
    | "github"
    | "figma"
    | "dribbble"
    | "instagram"
    | "twitter"
    | "discord"
    | "newsletter";
};

export type Venture = {
  slug: string;
  name: string;
  role: string;
  status: "building" | "live" | "archived" | "in-progress";
  summary: string;
  metric?: string;
  href?: string;
};

export type Project = {
  slug: string;
  name: string;
  category: "Mobile app" | "Web";
  status?: "coming-soon";
  summary: string;
  /** Long-form description. `null` means the old site only had placeholder copy. */
  description: string | null;
  thumb?: string;
  hero?: string;
  gallery: string[];
};

export type Role = {
  company: string;
  title: string;
  location: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  highlights: string[];
};

export type Education = {
  school: string;
  qualification: string;
  location: string;
  start: string;
  end: string;
};
