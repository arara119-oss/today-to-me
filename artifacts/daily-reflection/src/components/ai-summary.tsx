import { type DiaryAnalysis } from "@/lib/storage";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

interface AiSummaryProps {
  analysis: DiaryAnalysis | null;
  isVisible: boolean;
  isAnalyzing: boolean;
}

export function AiSummary({ analysis, isVisible, isAnalyzing }: AiSummaryProps) {
  return (
    <AnimatePresence mode="wait">
      {isAnalyzing ? (
        <motion.div
          key="analyzing"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center gap-3 py-10 text-muted-foreground"
        >
          <Loader2 className="w-4 h-4 animate-spin text-primary/50" />
          <span className="text-sm font-serif">오늘 하루를 읽고 있어요...</span>
        </motion.div>
      ) : isVisible && analysis ? (
        <motion.div
          key="result"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl border border-[#e8e4db] bg-[#fdfaf6] overflow-hidden shadow-sm"
        >
          {/* Pull-quote headline — the most important output */}
          <div className="px-8 pt-8 pb-7 border-b border-[#ede9e1]">
            <p className="text-[11px] font-medium tracking-[0.15em] text-primary/60 uppercase mb-5">
              오늘 하루를 한 문장으로
            </p>
            <blockquote className="font-serif text-[22px] sm:text-[26px] leading-[1.55] text-foreground font-medium relative pl-5 border-l-2 border-primary/30">
              {analysis.statusSummary}
            </blockquote>
          </div>

          {/* Detail rows */}
          <div className="divide-y divide-[#ede9e1]/60">
            <DetailRow
              emoji="💭"
              label="드러난 감정"
              value={
                <div className="flex flex-wrap gap-1.5">
                  {analysis.emotions.map(e => (
                    <span key={e} className="px-2.5 py-1 rounded-full bg-primary/8 border border-primary/15 text-xs font-medium text-primary/80">
                      {e}
                    </span>
                  ))}
                </div>
              }
            />
            <DetailRow
              emoji="🌀"
              label="주요 고민"
              value={analysis.mainWorries}
            />
            <DetailRow
              emoji="✨"
              label="의미 있는 포인트"
              value={analysis.meaningfulPoint}
            />
            <DetailRow
              emoji="🔖"
              label="결론 또는 미해결"
              value={analysis.conclusionOrOpen}
            />
          </div>

          <div className="px-6 py-3 text-center text-[11px] text-muted-foreground/50 bg-muted/10 border-t border-[#ede9e1]/60">
            일기 내용을 바탕으로 자동 생성된 성찰입니다
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DetailRow({
  emoji,
  label,
  value,
}: {
  emoji: string;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 px-8 py-5">
      <div className="flex items-center gap-2 sm:w-40 shrink-0">
        <span className="text-base">{emoji}</span>
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
      </div>
      <div className="flex-1 font-serif text-[15px] leading-relaxed text-foreground/85">
        {value}
      </div>
    </div>
  );
}
