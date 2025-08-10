import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const universities = pgTable("universities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  nameAr: text("name_ar"),
  nameFr: text("name_fr"),
  location: text("location").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  titleFr: text("title_fr"),
  description: text("description").notNull(),
  descriptionFr: text("description_fr"),
  field: text("field").notNull(), // Mathematics, Computer Science, Physics, Chemistry, Biology, Geology
  level: text("level").notNull(), // licence, master, doctorate
  semester: text("semester"), // S1, S2, S3, S4, S5, S6 (or null for doctorate)
  universityId: varchar("university_id").references(() => universities.id),
  materialCount: integer("material_count").default(0),
  gradient: text("gradient").notNull(), // CSS gradient class for card styling
  createdAt: timestamp("created_at").defaultNow(),
});

export const materials = pgTable("materials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  titleFr: text("title_fr"),
  type: text("type").notNull(), // textbook, lecture_notes, exercises, exam
  courseId: varchar("course_id").references(() => courses.id),
  url: text("url"),
  downloadCount: integer("download_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUniversitySchema = createInsertSchema(universities).omit({
  id: true,
  createdAt: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
});

export const insertMaterialSchema = createInsertSchema(materials).omit({
  id: true,
  createdAt: true,
});

export type InsertUniversity = z.infer<typeof insertUniversitySchema>;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type InsertMaterial = z.infer<typeof insertMaterialSchema>;

export type University = typeof universities.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Material = typeof materials.$inferSelect;
