import { useRoute, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCourse, useCourseLessons } from "@/hooks/use-courses";
import { useAuth } from "@/hooks/use-auth";
import { useEnrollments, useEnroll } from "@/hooks/use-enrollments";
import { CheckCircle, PlayCircle, Lock, BookOpen } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function CourseDetailsPage() {
  const [match, params] = useRoute("/courses/:id");
  const courseId = Number(params?.id);
  
  const { user } = useAuth();
  const { data: course, isLoading: loadingCourse } = useCourse(courseId);
  const { data: enrollments } = useEnrollments();
  const { mutate: enroll, isPending: enrolling } = useEnroll();
  
  const isEnrolled = !!enrollments?.find(e => e.courseId === courseId);
  const { data: lessons, isLoading: loadingLessons } = useCourseLessons(courseId, isEnrolled);
  
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonDialogOpen, setLessonDialogOpen] = useState(false);

  const handleLessonOpen = (lesson) => {
    setActiveLesson(lesson);
    setLessonDialogOpen(true);
  };

  if (loadingCourse) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <div className="h-64 rounded-2xl bg-muted animate-pulse mb-8" />
          <div className="h-8 w-1/3 bg-muted animate-pulse mb-4" />
          <div className="h-4 w-2/3 bg-muted animate-pulse" />
        </main>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-3xl font-bold">Course not found</h1>
          <Link href="/courses">
            <Button className="mt-4">Back to Courses</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-background pb-20">
        {/* Header Hero */}
        <div className="bg-muted/30 border-b">
          <div className="container py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 md:gap-12 items-start">
              <div>
                <div className="flex gap-2 mb-4">
                  <Badge>{course.curriculum}</Badge>
                  <Badge variant="outline">{course.subject}</Badge>
                  <Badge variant="outline">{course.level}</Badge>
                </div>
                <h1 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">
                  {course.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {course.description}
                </p>
                <div className="flex items-center gap-4">
                  {!isEnrolled ? (
                    user ? (
                      <Button 
                        size="lg" 
                        onClick={() => enroll(courseId)} 
                        disabled={enrolling}
                        className="text-lg px-8 h-12"
                      >
                        {enrolling ? "Enrolling..." : `Enroll Now $${(course.price / 100).toFixed(2)}`}
                      </Button>
                    ) : (
                      <Link href="/auth?tab=register">
                        <Button size="lg" className="text-lg px-8 h-12">Register to Enroll</Button>
                      </Link>
                    )
                  ) : (
                    <Button size="lg" variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200 pointer-events-none">
                      <CheckCircle className="mr-2 h-5 w-5" /> Already Enrolled
                    </Button>
                  )}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img 
                  src={course.imageUrl} 
                  alt={course.title} 
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container py-12">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-6 font-display">Course Curriculum</h2>
            
            {!isEnrolled ? (
              <Card className="p-8 text-center border-dashed bg-muted/10">
                <Lock className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-bold mb-2">Lessons Locked</h3>
                <p className="text-muted-foreground mb-6">Enroll in this course to access all video lessons and materials.</p>
              </Card>
            ) : loadingLessons ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-16 rounded-xl bg-muted animate-pulse" />)}
              </div>
            ) : lessons?.length === 0 ? (
              <div className="p-8 text-center bg-muted/20 rounded-xl">
                <p className="text-muted-foreground">No lessons available yet. Check back soon!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {lessons?.map((lesson, index) => (
                  <div 
                    key={lesson.id}
                    className="group flex items-center justify-between p-4 rounded-xl border bg-card hover:border-primary/50 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => handleLessonOpen(lesson)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{lesson.title}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">{lesson.content.substring(0, 100)}...</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <PlayCircle className="h-6 w-6 text-primary" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Lesson Player Modal */}
      <Dialog open={lessonDialogOpen} onOpenChange={setLessonDialogOpen}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden">
          {activeLesson && (
            <>
              <div className="bg-black w-full aspect-video flex items-center justify-center">
                {/* Simulated Video Player */}
                {activeLesson.videoUrl.includes('youtube') || activeLesson.videoUrl.includes('vimeo') ? (
                   <iframe 
                     src={activeLesson.videoUrl} 
                     className="w-full h-full"
                     allowFullScreen
                   />
                ) : (
                  <video controls className="w-full h-full max-h-[60vh]">
                    <source src={activeLesson.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
              <div className="p-6 overflow-y-auto flex-1 bg-background">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-display">{activeLesson.title}</DialogTitle>
                </DialogHeader>
                <Separator className="my-4" />
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  {activeLesson.content}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
