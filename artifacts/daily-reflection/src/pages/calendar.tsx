import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, addMonths, subMonths, getDay, isSameDay } from "date-fns";
import { ko } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useMonthRecords, useRecurringSchedules } from "@/hooks/use-reflection";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

// Map mood to basic background color for calendar dot
const MOOD_COLORS: Record<string, string> = {
  peaceful: "bg-blue-400",
  productive: "bg-amber-400",
  emotional: "bg-rose-400",
  healing: "bg-emerald-400",
  tired: "bg-indigo-400",
  hopeful: "bg-orange-400"
};

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date("2026-03-01"));
  
  const yearMonth = format(currentDate, 'yyyy-MM');
  const { data: records = {} } = useMonthRecords(yearMonth);
  const { data: schedules = [] } = useRecurringSchedules();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  
  // Create padded calendar grid (start from Sunday, end on Saturday)
  const startDate = new Date(monthStart);
  startDate.setDate(startDate.getDate() - startDate.getDay());
  
  const endDate = new Date(monthEnd);
  if (endDate.getDay() !== 6) {
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
  }

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="animate-in fade-in">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold">
          {format(currentDate, 'yyyy년 M월', { locale: ko })}
        </h1>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 border rounded-full hover:bg-muted transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextMonth} className="p-2 border rounded-full hover:bg-muted transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
        {/* Header Row */}
        <div className="grid grid-cols-7 border-b bg-muted/30">
          {WEEKDAYS.map(day => (
            <div key={day} className="py-4 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 auto-rows-fr">
          {calendarDays.map((day, idx) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const isCurrentMonth = isSameMonth(day, currentDate);
            const record = records[dateStr];
            
            // Fixed schedule ribbons for this day
            const dayOfWeek = getDay(day);
            const daySchedules = schedules.filter(s => s.daysOfWeek.includes(dayOfWeek));

            // Is today mock "2026-03-17"? Just for highlighting in prototype
            const isToday = dateStr === "2026-03-17";

            return (
              <div 
                key={dateStr}
                className={cn(
                  "min-h-[140px] border-b border-r p-2 transition-colors relative group",
                  !isCurrentMonth && "bg-muted/10 opacity-50",
                  idx % 7 === 6 && "border-r-0",
                  isToday && "bg-primary/5"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={cn(
                    "w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium",
                    isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                  )}>
                    {format(day, 'd')}
                  </span>
                  
                  {record?.mood && (
                    <div className={cn("w-3 h-3 rounded-full shadow-sm", MOOD_COLORS[record.mood])} />
                  )}
                </div>

                {/* Schedule Ribbons */}
                <div className="space-y-1 mb-2">
                  {daySchedules.map(sch => (
                    <div 
                      key={sch.id} 
                      className={cn("h-1.5 w-full rounded-sm opacity-60", sch.color)}
                      title={sch.label}
                    />
                  ))}
                </div>

                {/* Snippet / Link */}
                {record?.closing.oneSentence && (
                  <Link href="/">
                    <div className="text-[10px] leading-tight text-muted-foreground line-clamp-3 p-1.5 rounded bg-muted/30 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer cursor-alias">
                      {record.closing.oneSentence}
                    </div>
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-6 items-center px-4">
        <div className="text-sm font-medium text-muted-foreground mr-2">나의 고정 일정:</div>
        {schedules.map(sch => (
          <div key={sch.id} className="flex items-center gap-2 text-sm">
            <div className={cn("w-4 h-4 rounded", sch.color)} />
            <span>{sch.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
