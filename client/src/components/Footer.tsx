import { GraduationCap } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-primary">
              <GraduationCap className="h-6 w-6" />
              <span>EduStream</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium education platform tailored for American, British, and National curriculums.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Curriculums</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/courses?curriculum=American" className="hover:text-primary">American Diploma</Link></li>
              <li><Link href="/courses?curriculum=British" className="hover:text-primary">British System</Link></li>
              <li><Link href="/courses?curriculum=National" className="hover:text-primary">National Program</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Subjects</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/courses?subject=Math" className="hover:text-primary">Mathematics</Link></li>
              <li><Link href="/courses?subject=Science" className="hover:text-primary">Science</Link></li>
              <li><Link href="/courses?subject=English" className="hover:text-primary">English</Link></li>
              <li><Link href="/courses?subject=Arabic" className="hover:text-primary">Arabic</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/" className="hover:text-primary">Contact</Link></li>
              <li><Link href="/" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} EduStream Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
