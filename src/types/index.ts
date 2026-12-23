export interface Social {
  name: string;
  url: string;
  handle: string;
  icon: "linkedin" | "github";
}

export interface Profile {
  name: string;
  role: string;
  /** Public résumé contact email — rendered as the Contact section's CTA. */
  email: string;
  nowLine: string;
  chips: string[];
  socials: Social[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  gpa?: string;
  honors?: string;
  coursework?: string[];
  /** Course projects worth naming (described, never linked). */
  projects?: string[];
  /** Research and industry projects during the degree. */
  research?: string[];
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
  description: string;
  url?: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  /** Issue date (and validity, where it expires). */
  date?: string;
  featured?: boolean;
  url?: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  url: string;
  readingTime?: string;
}
