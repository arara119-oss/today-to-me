import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { storage, type DailyRecord } from "@/lib/storage";
import { STICKERS } from "@/components/sticker-selector";
import { Loader2, BookOpen } from "lucide-react";

function getStickerEmoji(id: string | null): string {
  if (!id) return "";
  return STICKERS.find(s => s.id === id)?.emoji ?? "";
}

function HistoryCard({ record, index }: { record: DailyRecord; index: number }) {
  const dateObj = new Date(record.date);
  const emoji = getStickerEmoji(record.sticker);
  const hasAnalysis = record.analysis && record.summaryGenerated;
  const hasDiary = record.freeDiary?.trim().length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: "easeOut" }}
    >
      <Link href="/">
        <div className="group block rounded-3xl border border-[#e8e4db] bg-[#fdfaf5] hover:border-[#c4a882]/40 hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden">
          {/* Header row */}
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#ede9e0]/60">
            <div className="flex items-center gap-3">
              {emoji && <span className="text-2xl leading-none">{emoji}</span>}
              <div>
                <p className="text-[10px] text-[#c4a882] font-semibold tracking-wide uppercase">
                  {format(dateObj, 'yyyy년 M월', { locale: ko })}
                </p>
                <p className="font-serif font-semibold text-[15px] text-[#3d2e25]">
                  {format(dateObj, 'd일 EEEE', { locale: ko })}
                </p>
              </div>
            </div>
            {record.sticker && (
              <span className="text-[11px] text-[#8b6f5e] bg-[#f0e8df] px-2.5 py-1 rounded-full font-medium">
                {record.sticker}
              </span>
            )}
          </div>

          {/* Summary sentence */}
          {hasAnalysis && (
            <div className="px-6 py-4 border-b border-[#ede9e0]/40">
              <p className="font-serif text-[14px] leading-relaxed text-[#5a4a3f] italic">
                "{record.analysis!.statusSummary}"
              </p>
            </div>
          )}

          {/* Diary excerpt */}
          {hasDiary && (
            <div className="px-6 py-4">
              <p className="text-[13px] leading-relaxed text-[#a09080] line-clamp-2 font-serif">
                {record.freeDiary}
              </p>
            </div>
          )}

          {/* Emotion tags */}
          {hasAnalysis && record.analysis!.emotions.length > 0 && (
            <div className="px-6 pb-5 flex flex-wrap gap-1.5">
              {record.analysis!.emotions.map(e => (
                <span key={e}
                  className="px-2.5 py-0.5 rounded-full bg-[#e8ddd4] text-[11px] font-medium text-[#6b5047]"
                >
                  {e}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export default function HistoryPage() {
  const [records, setRecords] = useState<DailyRecord[] | null>(null);

  useEffect(() => {
    storage.getAllRecords().then(all => {
      setRecords(all.filter(r => (r.freeDiary?.trim().length ?? 0) > 0 || r.summaryGenerated));
    });
  }, []);

  const items = records ?? [];

  return (
    <div>
      <header className="mb-10 pb-7 border-b border-[#e8e4db]">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#c4a882] uppercase mb-1.5">나의 기록들</p>
        <h1 className="text-4xl font-serif font-bold text-[#3d2e25]">지난 일기</h1>
        <p className="mt-2 text-sm text-[#b5a396] font-serif">그동안 써온 하루들을 돌아보세요.</p>
      </header>

      {records === null ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-[#c4a882]" />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4 text-[#c4b5a5]">
          <BookOpen className="w-9 h-9 opacity-25" />
          <p className="text-sm font-serif">아직 기록된 일기가 없어요.</p>
          <Link href="/">
            <span className="text-sm text-[#8b6f5e] hover:underline font-medium">오늘 일기 쓰러 가기 →</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((r, i) => (
            <HistoryCard key={r.date} record={r} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
