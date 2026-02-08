import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, CheckCircle, Globe, Award } from "lucide-react";
import { useCourses } from "@/hooks/use-courses";
import { CourseCard } from "@/components/CourseCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const { data: courses, isLoading } = useCourses();

  // Show only first 3 courses
  const featuredCourses = courses?.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-transparent py-20 md:py-32">
          <div className="container relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm font-medium text-primary shadow-sm mb-6 animate-fade-in-up">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              New Enrollment Open for 2024-2025
            </div>
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-foreground md:text-7xl mb-6">
              Master Your Curriculum <br />
              <span className="text-primary">Anytime, Anywhere</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground mb-10 text-balance">
              Expert-led video courses for American, British, and National curriculums. 
              Comprehensive lessons in Math, Science, English, and Arabic designed to help you excel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/courses">
                <Button size="lg" className="w-full sm:w-auto gap-2 text-lg h-12 px-8 shadow-lg shadow-primary/25">
                  Browse Courses <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth?tab=register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-12 px-8">
                  Student Registration
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/20 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Multiple Curriculums</h3>
                <p className="text-muted-foreground">Tailored content for American Diploma, British (IGCSE), and National systems.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/20 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 mb-4">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Expert-Led Lessons</h3>
                <p className="text-muted-foreground">High-quality prerecorded video lessons from experienced educators.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/20 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600 mb-4">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Track Your Progress</h3>
                <p className="text-muted-foreground">Monitor your learning journey and revisit lessons whenever you need.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-24 bg-muted/20">
          <div className="container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Courses</h2>
                <p className="text-muted-foreground">Start learning with our most popular courses</p>
              </div>
              <Link href="/courses">
                <Button variant="ghost" className="hidden sm:flex">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-[400px] rounded-2xl bg-muted animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredCourses?.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
            
            <div className="mt-12 text-center sm:hidden">
              <Link href="/courses">
                <Button variant="outline" size="lg" className="w-full">View All Courses</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container">
            <div className="rounded-3xl bg-primary px-6 py-16 md:px-16 md:py-20 text-center text-primary-foreground shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Learning?</h2>
                <p className="text-lg text-primary-foreground/80 mb-10">
                  Join thousands of students achieving their academic goals with our structured online courses.
                </p>
                <Link href="/auth?tab=register">
                  <Button size="lg" variant="secondary" className="text-primary font-bold h-14 px-10 text-lg">
                    Create Free Account
                  </Button>
                </Link>
              </div>
              
              {/* Background pattern */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute right-0 top-0 -mr-20 -mt-20 h-[400px] w-[400px] rounded-full border-[60px] border-white" />
                <div className="absolute left-0 bottom-0 -ml-20 -mb-20 h-[300px] w-[300px] rounded-full border-[40px] border-white" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
