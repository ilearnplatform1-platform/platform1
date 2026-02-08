import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { useCourses } from "@/hooks/use-courses";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter, X } from "lucide-react";

const CURRICULUMS = ["All", "American", "British", "National"];
const LEVELS = ["All", "Elementary", "Middle", "KS1", "KS2", "KS3"];
const SUBJECTS = ["All", "Math", "Science", "Arabic", "English"];

export default function CoursesPage() {
  const [filters, setFilters] = useState({
    curriculum: "All",
    level: "All",
    subject: "All",
  });
  
  const { data: courses, isLoading, error } = useCourses(filters);

  const FilterSidebar = ({ mobile = false }) => (
    <div className={`space-y-8 ${mobile ? "mt-6" : ""}`}>
      <div>
        <h3 className="font-display font-semibold mb-3">Curriculum</h3>
        <div className="flex flex-col gap-2">
          {CURRICULUMS.map((c) => (
            <Button
              key={c}
              variant={filters.curriculum === c ? "default" : "ghost"}
              className={`justify-start ${filters.curriculum === c ? "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary" : ""}`}
              onClick={() => setFilters({ ...filters, curriculum: c })}
            >
              {c}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-semibold mb-3">Subject</h3>
        <div className="flex flex-col gap-2">
          {SUBJECTS.map((s) => (
            <Button
              key={s}
              variant={filters.subject === s ? "default" : "ghost"}
              className={`justify-start ${filters.subject === s ? "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary" : ""}`}
              onClick={() => setFilters({ ...filters, subject: s })}
            >
              {s}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-semibold mb-3">Level</h3>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <Button
              key={l}
              variant={filters.level === l ? "outline" : "ghost"}
              size="sm"
              className={filters.level === l ? "border-primary text-primary" : "border-border"}
              onClick={() => setFilters({ ...filters, level: l })}
            >
              {l}
            </Button>
          ))}
        </div>
      </div>
      
      {(filters.curriculum !== "All" || filters.level !== "All" || filters.subject !== "All") && (
        <Button 
          variant="secondary" 
          className="w-full"
          onClick={() => setFilters({ curriculum: "All", level: "All", subject: "All" })}
        >
          Reset Filters <X className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-background py-8 md:py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-display">Explore Courses</h1>
              <p className="text-muted-foreground mt-1">Find the perfect course for your curriculum.</p>
            </div>
            
            {/* Mobile Filter Button */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <Filter className="mr-2 h-4 w-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <FilterSidebar mobile />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block">
              <div className="sticky top-24">
                <FilterSidebar />
              </div>
            </aside>

            {/* Course Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-[3/4] rounded-2xl bg-muted animate-pulse" />
                  ))}
                </div>
              ) : error ? (
                <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed">
                  <p className="text-destructive font-medium">Failed to load courses</p>
                  <Button variant="link" onClick={() => window.location.reload()}>Try again</Button>
                </div>
              ) : courses?.length === 0 ? (
                <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed">
                  <h3 className="text-lg font-bold mb-2">No courses found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters.</p>
                  <Button onClick={() => setFilters({ curriculum: "All", level: "All", subject: "All" })}>
                    Clear All Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses?.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
