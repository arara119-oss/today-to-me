import { useState } from "react";
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isSameMonth, addMonths, subMonths, getDay
} from "date-fns";
import { ko } from "date-fns/locale";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMonthRecords } from "@/hooks/use-reflection";
import { type DailyRecord } from "@/lib/storage";
import { STICKERS, getStickerById } from "@/components/sticker-selector";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 4 usage categories
const USAGE_CATS = [
  { key: "work",    label: "일/집중",    color: "#e8a878" },
  { key: "social",  label: "사람/관계",  color: "#e89ab4" },
  { key: "rest",    label: "휴식/회복",  color: "#88c898" },
  { key: "reflect", label: "정리/성찰",  color: "#b8a8d8" },
] as const;

function parseMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
}

function inferUsage(record: DailyRecord): [number, number, number, number] {
  const blocks = record.timeBlocks ?? [];

  if (blocks.length > 0) {
    const counts = [0, 0, 0, 0];
    let total = 0;
    for (const b of blocks) {
      const mins = Math.max(0, parseMinutes(b.end) - parseMinutes(b.start));
      total += mins;
      const l = b.label;
      if (/기획|작성|수정|개발|이메일|집중|업무|준비/.test(l))      counts[0] += mins;
      else if (/회의|미팅|팀|만남|커피|식사|점심|저녁|사람/.test(l)) counts[1] += mins;
      else if (/산책|쉬|휴식|운동|잠|수면/.test(l))                   counts[2] += mins;
      else if (/일기|성찰|정리|독서|명상|공부/.test(l))               counts[3] += mins;
      else counts[0] += mins;
    }
    if (total > 0) return counts.map(c => c / total) as [number, number, number, number];
  }

  // Fallback: keyword scan over diary text
  const text = record.freeDiary ?? "";
  if (!text) return [0.4, 0.2, 0.2, 0.2];
  const scores = [
    ["업무", "회의", "기획", "집중", "작성", "수정", "개발"].filter(w => text.includes(w)).length,
    ["팀원", "친구", "가족", "대화", "만났", "함께", "식사"].filter(w => text.includes(w)).length,
    ["산책", "쉬었", "휴식", "운동", "점심", "잠"].filter(w => text.includes(w)).length,
    ["생각", "느꼈", "깨달", "성찰", "정리", "일기"].filter(w => text.includes(w)).length,
  ];
  const total = scores.reduce((a, b) => a + b, 0) || 4;
  return scores.map(s => s / total) as [number, number, number, number];
}

function UsageStrip({ ratios }: { ratios: [number, number, number, number] }) {
  return (
    <div className="flex w-full h-[5px] rounded-full overflow-hidden gap-[1px]">
      {USAGE_CATS.map((cat, i) => {
        const pct = Math.round(ratios[i] * 100);
        if (pct === 0) return null;
        return (
          <div
            key={cat.key}
            style={{ width: `${pct}%`, backgroundColor: cat.color }}
            title={`${cat.label} ${pct}%`}
          />
        );
      })}
    </div>
  );
}

function DayDetail({ record, onClose }: { record: DailyRecord; onClose: () => void }) {
  const sticker = getStickerById(record.sticker);
  const ratios = inferUsage(record);
  const dateObj = new Date(record.date);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      <div
        className="relative z-10 bg-[#fdfaf5] rounded-3xl border border-[#e8e4db] shadow-2xl w-full max-w-sm p-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-[11px] text-[#c4a882] font-semibold tracking-widest uppercase mb-0.5">
              {format(dateObj, 'M월', { locale: ko })}
            </p>
            <h3 className="font-serif text-2xl font-bold text-[#3d2e25]">
              {format(dateObj, 'd일 EEEE', { locale: ko })}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#e8e4db] transition-colors mt-1">
            <X className="w-4 h-4 text-[#b5a396]" />
          </button>
        </div>

        {/* Sticker */}
        {sticker && (
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-sm font-medium text-[#5a4a3f]"
            style={{ backgroundColor: sticker.bg }}
          >
            <span>{sticker.emoji}</span>
            <span>{sticker.label}</span>
          </div>
        )}

        {/* Summary */}
        {record.analysis?.statusSummary && (
          <blockquote className="font-serif text-[15px] leading-[1.65] text-[#3d2e25] italic border-l-2 border-[#d4b896] pl-4 mb-5">
            "{record.analysis.statusSummary}"
          </blockquote>
        )}

        {/* Diary excerpt */}
        {record.freeDiary && (
          <p className="text-[13px] text-[#7a6a60] font-serif leading-relaxed line-clamp-3 mb-5">
            {record.freeDiary}
          </p>
        )}

        {/* Usage */}
        <div className="mb-2">
          <p className="text-[10px] text-[#c4a882] font-semibold tracking-wide uppercase mb-2">하루 사용</p>
          <UsageStrip ratios={ratios} />
          <div className="flex gap-3 mt-1.5 flex-wrap">
            {USAGE_CATS.map((cat, i) => {
              const pct = Math.round(ratios[i] * 100);
              if (pct === 0) return null;
              return (
                <span key={cat.key} className="text-[10px] text-[#a09080] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: cat.color }} />
                  {cat.label} {pct}%
                </span>
              );
            })}
          </div>
        </div>

        {/* Link to today */}
        <Link href="/">
          <button className="mt-5 w-full py-2.5 rounded-2xl bg-[#f0e8df] text-[#8b6f5e] text-sm font-medium hover:bg-[#e8ddd4] transition-colors">
            오늘 기록 보기 →
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date("2026-03-01"));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const yearMonth = format(currentDate, 'yyyy-MM');
  const { data: records = {} } = useMonthRecords(yearMonth);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);

  const gridStart = new Date(monthStart);
  gridStart.setDate(gridStart.getDate() - gridStart.getDay());
  const gridEnd = new Date(monthEnd);
  if (gridEnd.getDay() !== 6) gridEnd.setDate(gridEnd.getDate() + (6 - gridEnd.getDay()));

  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });
  const selectedRecord = selectedDate ? records[selectedDate] : null;

  return (
    <div>
      {/* Header */}
      <header className="flex items-end justify-between mb-8 pb-7 border-b border-[#e8e4db]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#c4a882] uppercase mb-1.5">월간 캘린더</p>
          <h1 className="text-4xl font-serif font-bold text-[#3d2e25]">
            {format(currentDate, 'yyyy년 M월', { locale: ko })}
          </h1>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
            className="w-9 h-9 rounded-full border border-[#e8e4db] hover:bg-[#f0ebe4] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#8b6f5e]" />
          </button>
          <button
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            className="w-9 h-9 rounded-full border border-[#e8e4db] hover:bg-[#f0ebe4] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-[#8b6f5e]" />
          </button>
        </div>
      </header>

      {/* Calendar grid */}
      <div className="rounded-3xl border border-[#e8e4db] bg-white/60 overflow-hidden">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 border-b border-[#e8e4db] bg-[#faf6f0]/50">
          {WEEKDAYS.map((d, i) => (
            <div
              key={d}
              className={cn(
                "py-3 text-center text-[11px] font-semibold tracking-wide",
                i === 0 ? "text-[#e08080]" : i === 6 ? "text-[#8090c0]" : "text-[#b5a396]"
              )}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const isCurrentMonth = isSameMonth(day, currentDate);
            const record = records[dateStr];
            const sticker = getStickerById(record?.sticker ?? null);
            const hasData = !!record?.sticker || !!record?.freeDiary;
            const isToday = dateStr === "2026-03-17";
            const isSelected = selectedDate === dateStr;
            const dayOfWeek = getDay(day);
            const isSun = dayOfWeek === 0;
            const isSat = dayOfWeek === 6;
            const usage = hasData ? inferUsage(record!) : null;

            return (
              <button
                key={dateStr}
                onClick={() => hasData ? setSelectedDate(isSelected ? null : dateStr) : undefined}
                className={cn(
                  "relative min-h-[80px] p-2 border-b border-r border-[#f0ece4] flex flex-col items-center gap-1.5 transition-all duration-150",
                  !isCurrentMonth && "opacity-25",
                  idx % 7 === 6 && "border-r-0",
                  hasData && "cursor-pointer hover:bg-[#faf4ec]",
                  !hasData && "cursor-default",
                  isSelected && "bg-[#faf0e4] ring-1 ring-inset ring-[#d4b896]/40",
                  isToday && !isSelected && "bg-[#fdf6ee]"
                )}
              >
                {/* Date number */}
                <div className={cn(
                  "w-7 h-7 flex items-center justify-center rounded-full text-[12px] font-semibold shrink-0",
                  isToday
                    ? "bg-[#8b6f5e] text-white"
                    : isSun ? "text-[#e08080]"
                    : isSat ? "text-[#8090c0]"
                    : "text-[#5a4a3f]"
                )}>
                  {format(day, 'd')}
                </div>

                {/* Mood emoji */}
                {sticker ? (
                  <span className="text-[22px] leading-none">{sticker.emoji}</span>
                ) : (
                  <div className="h-[22px]" />
                )}

                {/* Usage strip */}
                {usage && (
                  <div className="w-full px-1">
                    <UsageStrip ratios={usage} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Usage legend */}
      <div className="mt-5 flex flex-wrap gap-4 items-center px-1">
        {USAGE_CATS.map(cat => (
          <div key={cat.key} className="flex items-center gap-1.5 text-[11px] text-[#a09080]">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
            {cat.label}
          </div>
        ))}
        <div className="text-[11px] text-[#c4b5a5] ml-2">날짜를 누르면 자세히 볼 수 있어요</div>
      </div>

      {/* Mood legend */}
      <div className="mt-4 flex flex-wrap gap-3 items-center px-1">
        {STICKERS.map(s => (
          <div key={s.id} className="flex items-center gap-1 text-[11px] text-[#a09080]">
            <span>{s.emoji}</span>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Day detail modal */}
      <AnimatePresence>
        {selectedDate && selectedRecord && (
          <DayDetail
            key={selectedDate}
            record={selectedRecord}
            onClose={() => setSelectedDate(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
