import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Calendar, BookOpen, PenLine, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-card/80 backdrop-blur-md border-t z-50 px-6 py-4 flex justify-around items-center">
        <Link href="/" className={cn("flex flex-col items-center gap-1", location === "/" ? "text-primary" : "text-muted-foreground")}>
          <PenLine className="w-5 h-5" />
          <span className="text-xs font-medium">오늘</span>
        </Link>
        <Link href="/calendar" className={cn("flex flex-col items-center gap-1", location === "/calendar" ? "text-primary" : "text-muted-foreground")}>
          <Calendar className="w-5 h-5" />
          <span className="text-xs font-medium">월간</span>
        </Link>
        <Link href="/search" className={cn("flex flex-col items-center gap-1", location === "/search" ? "text-primary" : "text-muted-foreground")}>
          <Search className="w-5 h-5" />
          <span className="text-xs font-medium">검색</span>
        </Link>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 flex-col border-r bg-card/30 min-h-screen sticky top-0 px-6 py-12">
        <div className="flex items-center gap-3 mb-16">
          <BookOpen className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-serif font-semibold">하루 마무리</h1>
        </div>

        <nav className="flex flex-col gap-4">
          <Link 
            href="/" 
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300", 
              location === "/" ? "bg-primary/10 text-primary font-medium shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <PenLine className="w-5 h-5" />
            <span>오늘의 기록</span>
          </Link>
          <Link 
            href="/calendar" 
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300", 
              location === "/calendar" ? "bg-primary/10 text-primary font-medium shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Calendar className="w-5 h-5" />
            <span>월간 캘린더</span>
          </Link>
          <Link 
            href="/search" 
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300", 
              location === "/search" ? "bg-primary/10 text-primary font-medium shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Search className="w-5 h-5" />
            <span>검색</span>
          </Link>
        </nav>

        <div className="mt-auto opacity-60 text-sm text-center font-serif text-muted-foreground">
          "오늘 하루도 수고 많으셨습니다."
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-12 max-w-4xl mx-auto w-full p-4 sm:p-6 md:p-12 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}