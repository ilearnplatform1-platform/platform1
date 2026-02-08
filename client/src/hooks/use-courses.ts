import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertCourse, type InsertLesson } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// Fetch all courses with optional filters
export function useCourses(filters?: { curriculum?: string; level?: string; subject?: string }) {
  // Create a stable query key based on filters
  const queryKey = [api.courses.list.path, filters];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Build query string manually or use URLSearchParams
      const url = new URL(api.courses.list.path, window.location.origin);
      if (filters?.curriculum && filters.curriculum !== "All") url.searchParams.append("curriculum", filters.curriculum);
      if (filters?.level && filters.level !== "All") url.searchParams.append("level", filters.level);
      if (filters?.subject && filters.subject !== "All") url.searchParams.append("subject", filters.subject);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch courses");
      return api.courses.list.responses[200].parse(await res.json());
    },
  });
}

// Fetch single course
export function useCourse(id: number) {
  return useQuery({
    queryKey: [api.courses.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.courses.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch course");
      return api.courses.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// Fetch lessons for a course
export function useCourseLessons(courseId: number, isEnrolled: boolean) {
  return useQuery({
    queryKey: [api.lessons.list.path, courseId],
    queryFn: async () => {
      const url = buildUrl(api.lessons.list.path, { courseId });
      const res = await fetch(url);
      if (res.status === 401 || res.status === 403) {
        // Not enrolled or not logged in
        throw new Error("You must enroll to view lessons");
      }
      if (!res.ok) throw new Error("Failed to fetch lessons");
      return api.lessons.list.responses[200].parse(await res.json());
    },
    enabled: !!courseId && isEnrolled,
    retry: false,
  });
}

// Create Course (Admin)
export function useCreateCourse() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertCourse) => {
      const res = await fetch(api.courses.create.path, {
        method: api.courses.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create course");
      }
      return api.courses.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.courses.list.path] });
      toast({ title: "Success", description: "Course created successfully" });
    },
    onError: (err) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}

// Create Lesson (Admin)
export function useCreateLesson() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ courseId, ...data }: InsertLesson) => {
      const url = buildUrl(api.lessons.create.path, { courseId });
      const res = await fetch(url, {
        method: api.lessons.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create lesson");
      }
      return api.lessons.create.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.lessons.list.path, variables.courseId] });
      toast({ title: "Success", description: "Lesson added successfully" });
    },
    onError: (err) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}
