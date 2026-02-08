import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useEnrollments } from "@/hooks/use-enrollments";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, AlertCircle } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: enrollments, isLoading } = useEnrollments();

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Please log in to view dashboard</h2>
        <Link href="/auth"><Button>Login</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      <main className="flex-1 container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-display">Student Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.username}!</p>
          </div>
          <Link href="/courses">
            <Button>Explore New Courses</Button>
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrollments?.length || 0}</div>
            </CardContent>
          </Card>
          {/* Placeholders for future stats */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Lessons</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>
        </div>

        <h2 className="text-2xl font-bold mb-6 font-display">My Courses</h2>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-64 rounded-xl bg-muted animate-pulse" />)}
          </div>
        ) : enrollments?.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed shadow-sm">
            <h3 className="text-xl font-bold mb-2">You haven't enrolled in any courses yet.</h3>
            <p className="text-muted-foreground mb-6">Start your learning journey by browsing our catalog.</p>
            <Link href="/courses">
              <Button size="lg">Browse Courses</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments?.map((enrollment) => (
              <div key={enrollment.id} className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg">
                <div className="aspect-video w-full overflow-hidden bg-muted relative">
                  <img
                    src={enrollment.course.imageUrl}
                    alt={enrollment.course.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link href={`/courses/${enrollment.courseId}`}>
                      <Button variant="secondary" className="font-bold">Continue Learning</Button>
                    </Link>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="line-clamp-1 text-lg font-bold mb-2">{enrollment.course.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <span>{enrollment.course.subject}</span>
                    <span>•</span>
                    <span>{enrollment.course.curriculum}</span>
                  </div>
                  <div className="mt-auto pt-4 border-t">
                     <Link href={`/courses/${enrollment.courseId}`}>
                       <Button className="w-full" variant="outline">Go to Course</Button>
                     </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
