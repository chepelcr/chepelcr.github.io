import { getCourses, type Course } from "@/repositories/courses.repository";

/** Courses in display order. */
export function getOrderedCourses(): Course[] {
  return [...getCourses()].sort((a, b) => a.order - b.order);
}
