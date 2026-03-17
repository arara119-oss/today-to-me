import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { storage, type DailyRecord } from "@/lib/storage";
import { Loader2, BookOpen } from "lucide-react";

const STICKER_EMOJIS: Record<string, string> = {
  "평온함": "🌿", "몰입": "🔥", "감정기복": "🌊", "회복": "🌱",
  "뿌듯함": "✨", "혼란": "🌀", "감사": "🙏", "버팀": "🪨", "희망": "🌅",
};

function HistoryCard({ record, index }: { record: DailyRecord; index: number }) {
  const dateObj = new Date(record.date);
  const stickerEmoji = record.sticker ? STICKER_EMOJIS[record.sticker] : null;
  const hasDiary = record.freeDiary?.trim().length > 0;
  const hasAnalysis = record.analysis && record.summaryGenerated;

  if (!hasDiary && !hasAnalysis) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: "easeOut" }}
    >
      <Link href="/">
        <div className="group block rounded-3xl border border-[#e8e4db] bg-[#fdfaf6] hover:border-primary/30 hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer">
          {/* Card header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#ede9e1]/60">
            <div className="flex items-center gap-3">
              {stickerEmoji && (
                <span className="text-2xl leading-none" title={record.sticker ?? ""}>
                  {stickerEmoji}
                </span>
              )}
              <div>
                <p className="text-[11px] text-muted-foreground/60 font-medium tracking-wide uppercase">
                  {format(dateObj, 'yyyy년 M월', { locale: ko })}
                </p>
                <p className="font-serif font-semibold text-base text-foreground">
                  {format(dateObj, 'd일 EEEE', { locale: ko })}
                </p>
              </div>
            </div>
            {record.sticker && (
              <span className="text-xs text-muted-foreground/60 bg-muted/40 px-2.5 py-1 rounded-full font-medium border border-border/30">
                {record.sticker}
              </span>
            )}
          </div>

          {/* Summary sentence — the headline */}
          {hasAnalysis && (
            <div className="px-6 py-4 border-b border-[#ede9e1]/40">
              <p className="font-serif text-[15px] leading-[1.65] text-foreground/80 italic">
                "{record.analysis!.statusSummary}"
              </p>
            </div>
          )}

          {/* Diary excerpt */}
          {hasDiary && (
            <div className="px-6 py-4">
              <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2 font-serif">
                {record.freeDiary}
              </p>
            </div>
          )}

          {/* Emotion tags */}
          {hasAnalysis && record.analysis!.emotions.length > 0 && (
            <div className="px-6 pb-5 flex flex-wrap gap-1.5">
              {record.analysis!.emotions.map(e => (
                <span key={e} className="px-2 py-0.5 rounded-full bg-primary/8 border border-primary/15 text-[11px] font-medium text-primary/70">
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
      setRecords(all.filter(r => r.freeDiary?.trim().length > 0 || r.summaryGenerated));
    });
  }, []);

  const filledRecords = records?.filter(r => r.freeDiary?.trim().length > 0 || r.summaryGenerated) ?? [];

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 pb-6 border-b">
        <p className="text-sm text-muted-foreground mb-1 tracking-wide">나의 기록들</p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
          지난 일기
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          그동안 써온 하루들을 돌아보세요.
        </p>
      </header>

      {records === null ? (
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-primary/40" />
        </div>
      ) : filledRecords.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-4">
          <BookOpen className="w-10 h-10 opacity-20" />
          <p className="text-sm">아직 기록된 일기가 없습니다.</p>
          <Link href="/">
            <span className="text-sm text-primary hover:underline">오늘의 일기 쓰러 가기 →</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filledRecords.map((record, i) => (
            <HistoryCard key={record.date} record={record} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
