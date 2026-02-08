import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  // Setup Auth
  setupAuth(app);

  // Courses
  app.get(api.courses.list.path, async (req, res) => {
    const filters = req.query as { curriculum?: string; level?: string; subject?: string };
    const courses = await storage.getCourses(filters);
    res.json(courses);
  });

  app.get(api.courses.get.path, async (req, res) => {
    const course = await storage.getCourse(Number(req.params.id));
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  });

  app.post(api.courses.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const input = api.courses.create.input.parse(req.body);
      const course = await storage.createCourse(input);
      res.status(201).json(course);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Lessons
  app.get(api.lessons.list.path, async (req, res) => {
    const courseId = Number(req.params.courseId);
    
    // Check enrollment if not admin
    if (!req.isAuthenticated()) {
       return res.status(401).json({ message: "Unauthorized" });
    }

    const isEnrolled = await storage.checkEnrollment(req.user.id, courseId);
    if (!isEnrolled && req.user.role !== 'admin') {
      return res.status(403).json({ message: "Not enrolled in this course" });
    }

    const lessons = await storage.getLessons(courseId);
    res.json(lessons);
  });

  app.post(api.lessons.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const courseId = Number(req.params.courseId);
      const input = api.lessons.create.input.parse(req.body);
      const lesson = await storage.createLesson({ ...input, courseId });
      res.status(201).json(lesson);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Enrollments
  app.get(api.enrollments.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const enrollments = await storage.getEnrollments(req.user.id);
    res.json(enrollments);
  });

  app.post(api.enrollments.create.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    try {
      const input = api.enrollments.create.input.parse(req.body);
      
      const existing = await storage.checkEnrollment(req.user.id, input.courseId);
      if (existing) {
        return res.status(400).json({ message: "Already enrolled" });
      }

      const enrollment = await storage.createEnrollment({
        userId: req.user.id,
        courseId: input.courseId,
      });
      res.status(201).json(enrollment);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Seeding
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const courses = await storage.getCourses();
  if (courses.length === 0) {
    // American Curriculum
    const mathElem = await storage.createCourse({
      title: "Elementary Math - Grade 1",
      description: "Basic arithmetic and geometry for beginners.",
      curriculum: "American",
      level: "Elementary",
      subject: "Math",
      imageUrl: "https://placehold.co/600x400?text=Elementary+Math",
      price: 1999, // $19.99
    });
    
    await storage.createLesson({
      courseId: mathElem.id,
      title: "Introduction to Numbers",
      content: "Learning numbers 1-10.",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
      order: 1,
    });

    const sciMid = await storage.createCourse({
      title: "Middle School Science",
      description: "Introduction to biology and chemistry.",
      curriculum: "American",
      level: "Middle",
      subject: "Science",
      imageUrl: "https://placehold.co/600x400?text=Middle+Science",
      price: 2499,
    });

    // British Curriculum
    await storage.createCourse({
      title: "KS1 English",
      description: "Phonics and reading basics.",
      curriculum: "British",
      level: "KS1",
      subject: "English",
      imageUrl: "https://placehold.co/600x400?text=KS1+English",
      price: 1499,
    });

    await storage.createCourse({
      title: "KS2 Math",
      description: "Multiplication and division.",
      curriculum: "British",
      level: "KS2",
      subject: "Math",
      imageUrl: "https://placehold.co/600x400?text=KS2+Math",
      price: 1899,
    });

    await storage.createCourse({
      title: "KS3 Arabic",
      description: "Advanced Arabic grammar.",
      curriculum: "British",
      level: "KS3",
      subject: "Arabic",
      imageUrl: "https://placehold.co/600x400?text=KS3+Arabic",
      price: 2199,
    });

    // National Curriculum
    await storage.createCourse({
      title: "National Math",
      description: "Standard national curriculum mathematics.",
      curriculum: "National",
      level: "Standard",
      subject: "Math",
      imageUrl: "https://placehold.co/600x400?text=National+Math",
      price: 1500,
    });

    console.log("Database seeded successfully!");
  }
}
