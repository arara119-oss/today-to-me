import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Calendar, BookOpen, PenLine, Search, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/",         icon: PenLine,  label: "오늘의 기록",  short: "오늘"  },
  { href: "/history",  icon: Clock,    label: "지난 일기",    short: "기록"  },
  { href: "/calendar", icon: Calendar, label: "월간 캘린더",  short: "월간"  },
  { href: "/search",   icon: Search,   label: "검색",         short: "검색"  },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-[#faf8f4] flex flex-col md:flex-row">
      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-[#faf8f4]/90 backdrop-blur-md border-t border-[#e8e4db] z-50 px-2 py-3 flex justify-around items-center">
        {NAV_ITEMS.map(({ href, icon: Icon, short }) => {
          const active = location === href;
          return (
            <Link key={href} href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all",
                active ? "text-[#8b6f5e]" : "text-[#c4b5a5]"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{short}</span>
            </Link>
          );
        })}
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex w-56 flex-col border-r border-[#e8e4db] bg-[#f5f1eb]/60 min-h-screen sticky top-0 px-5 py-12">
        <div className="mb-12 px-2">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-4 h-4 text-[#8b6f5e]/70" />
            <span className="text-[11px] text-[#b5a396] font-medium tracking-widest uppercase">journal</span>
          </div>
          <h1 className="text-[18px] font-serif font-bold text-[#5a4a3f] leading-tight">오늘, 나에게</h1>
        </div>

        <nav className="flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
            const active = location === href;
            return (
              <Link key={href} href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition-all duration-200",
                  active
                    ? "bg-[#8b6f5e]/10 text-[#8b6f5e] font-medium"
                    : "text-[#b5a396] hover:bg-[#8b6f5e]/5 hover:text-[#6b5047]"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto text-[11px] font-serif text-[#c4b5a5] text-center leading-relaxed px-2">
          "오늘도 수고했어요."
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 pb-28 md:pb-16 max-w-2xl mx-auto w-full px-5 pt-8 sm:px-8 md:px-12 md:pt-12">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
