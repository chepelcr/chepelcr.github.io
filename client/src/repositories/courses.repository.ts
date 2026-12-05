import data from "@/content/courses.json";

interface LocalizedText {
  es: string;
  en: string;
}

export interface Course {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  level: LocalizedText;
  image: string;
  brandColor?: string;
  topics: LocalizedText[];
  /** Decorative terminal lines shown behind the course logo. */
  preview: string[];
  technologies: string[];
  liveUrl: string;
  featured: boolean;
  order: number;
}

const courses = data as Course[];

export function getCourses(): Course[] {
  return courses;
}
