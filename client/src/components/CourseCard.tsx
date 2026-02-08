import { Link } from "wouter";
import { type Course } from "@shared/schema";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, BarChart } from "lucide-react";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardHeader className="p-4 pb-2">
        <div className="flex flex-wrap gap-2 mb-2">
          <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
            {course.curriculum}
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            {course.subject}
          </Badge>
        </div>
        <h3 className="line-clamp-2 font-display text-lg font-bold leading-tight group-hover:text-primary transition-colors">
          {course.title}
        </h3>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="line-clamp-2 text-sm text-muted-foreground mb-4">
          {course.description}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <BarChart className="h-3 w-3" />
            <span>{course.level}</span>
          </div>
          {/* Placeholder stats since schema doesn't have them yet */}
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Self-paced</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t p-4 bg-muted/20">
        <div className="font-bold text-primary">
          ${(course.price / 100).toFixed(2)}
        </div>
        <Link href={`/courses/${course.id}`}>
          <Button size="sm" className="gap-2">
            View Course <BookOpen className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
