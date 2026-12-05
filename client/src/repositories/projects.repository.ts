import data from "@/content/projects.json";

export type ProjectAccessMode = "request" | "link";

interface LocalizedText {
  es: string;
  en: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  /** Short one-line pitch shown under the title. */
  tagline?: LocalizedText;
  description: LocalizedText;
  type: string;
  /** Logo (or image) for light surfaces. */
  image: string;
  /** Optional logo variant for dark surfaces. */
  logoDark?: string;
  /** Brand hex used to tint the logo panel. */
  brandColor?: string;
  technologies: string[];
  features: LocalizedText[];
  githubUrl?: string;
  liveUrl?: string;
  accessMode: string;
  featured: boolean;
  includeInCv: boolean;
  order: number;
  iconName?: string;
}

const projects = data as Project[];

export function getProjects(): Project[] {
  return projects;
}
