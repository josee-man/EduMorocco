import { Course, University, Material } from "@shared/schema";

export type CourseWithUniversity = Course & {
  university?: University;
};

export type CourseFilters = {
  level?: string;
  field?: string;
  semester?: string;
  search?: string;
  universityId?: string;
};

export { Course, University, Material };
