import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Calendar, BookOpen, PenLine, Search, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/",         icon: PenLine,   label: "오늘의 기록",  short: "오늘"  },
  { href: "/history",  icon: Clock,     label: "지난 일기",    short: "기록"  },
  { href: "/calendar", icon: Calendar,  label: "월간 캘린더",  short: "월간"  },
  { href: "/search",   icon: Search,    label: "검색",         short: "검색"  },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile nav — fixed bottom bar */}
      <div className="md:hidden fixed bottom-0 w-full bg-card/85 backdrop-blur-md border-t z-50 px-2 py-3 flex justify-around items-center">
        {NAV_ITEMS.map(({ href, icon: Icon, short }) => {
          const active = location === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{short}</span>
            </Link>
          );
        })}
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex w-60 flex-col border-r bg-card/30 min-h-screen sticky top-0 px-5 py-12">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-12 px-2">
          <BookOpen className="w-5 h-5 text-primary/70" />
          <h1 className="text-[17px] font-serif font-semibold tracking-tight">하루 마무리</h1>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
            const active = location === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                  active
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto text-[11px] text-center font-serif text-muted-foreground/50 leading-relaxed px-2">
          "오늘 하루도<br />수고 많으셨습니다."
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 pb-28 md:pb-16 max-w-3xl mx-auto w-full p-5 sm:p-8 md:p-12 lg:p-16">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
