import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("student").notNull(), // 'student' or 'admin'
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });

// Courses
export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  curriculum: text("curriculum").notNull(), // 'American', 'British', 'National'
  level: text("level").notNull(), // 'Elementary', 'Middle', 'KS1', 'KS2', 'KS3'
  subject: text("subject").notNull(), // 'Math', 'Science', 'Arabic', 'English'
  imageUrl: text("image_url").notNull(),
  price: integer("price").notNull(), // In cents
});

export const insertCourseSchema = createInsertSchema(courses).omit({ id: true });

// Lessons
export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  videoUrl: text("video_url").notNull(),
  order: integer("order").notNull(),
});

export const insertLessonSchema = createInsertSchema(lessons).omit({ id: true });

// Enrollments
export const enrollments = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  courseId: integer("course_id").notNull(),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({ id: true, enrolledAt: true });

// Relations
export const coursesRelations = relations(courses, ({ many }) => ({
  lessons: many(lessons),
  enrollments: many(enrollments),
}));

export const lessonsRelations = relations(lessons, ({ one }) => ({
  course: one(courses, {
    fields: [lessons.courseId],
    references: [courses.id],
  }),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  user: one(users, {
    fields: [enrollments.userId],
    references: [users.id],
  }),
  course: one(courses, {
    fields: [enrollments.courseId],
    references: [courses.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  enrollments: many(enrollments),
}));


// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;

export type Lesson = typeof lessons.$inferSelect;
export type InsertLesson = z.infer<typeof insertLessonSchema>;

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;

// API Request/Response Types
export type CreateCourseRequest = InsertCourse;
export type CreateLessonRequest = InsertLesson;
export type CreateEnrollmentRequest = { courseId: number }; // User inferred from session
