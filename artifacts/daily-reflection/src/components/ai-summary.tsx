import { type DiaryAnalysis } from "@/lib/storage";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

interface Props {
  analysis: DiaryAnalysis | null;
  isVisible: boolean;
  isAnalyzing: boolean;
}

export function AiSummary({ analysis, isVisible, isAnalyzing }: Props) {
  return (
    <AnimatePresence mode="wait">
      {isAnalyzing ? (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2.5 py-8 text-[#b5a396]"
        >
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm font-serif">오늘 하루를 읽고 있어요...</span>
        </motion.div>
      ) : isVisible && analysis ? (
        <motion.div
          key="result"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-3xl border border-[#e8e4db] bg-[#fdfaf6] overflow-hidden"
        >
          {/* 오늘의 한 줄 요약 — headline */}
          <div className="px-7 pt-7 pb-6 border-b border-[#ede9e0]">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#c4a882] uppercase mb-4">
              오늘의 한 줄 요약
            </p>
            <blockquote className="font-serif text-[20px] sm:text-[22px] leading-[1.6] text-[#3d2e25] font-medium border-l-[3px] border-[#d4b896] pl-5">
              {analysis.statusSummary}
            </blockquote>
          </div>

          {/* Detail rows */}
          <div className="divide-y divide-[#ede9e0]/70">
            {/* 오늘의 상태 / 주요 감정 */}
            <Row label="주요 감정">
              <div className="flex flex-wrap gap-1.5">
                {analysis.emotions.map(e => (
                  <span key={e}
                    className="px-3 py-1 rounded-full bg-[#eee8e0] text-[12px] text-[#6b5047] font-medium"
                  >
                    {e}
                  </span>
                ))}
              </div>
            </Row>

            <Row label="주요 고민">
              <p className="font-serif text-[14px] leading-relaxed text-[#5a4a3f]">
                {analysis.mainWorries}
              </p>
            </Row>

            <Row label="의미 있는 포인트">
              <p className="font-serif text-[14px] leading-relaxed text-[#5a4a3f]">
                {analysis.meaningfulPoint}
              </p>
            </Row>

            <Row label="결론 / 아직 남은 질문">
              <p className="font-serif text-[14px] leading-relaxed text-[#5a4a3f]">
                {analysis.conclusionOrOpen}
              </p>
            </Row>
          </div>

          <div className="px-6 py-2.5 text-center text-[10px] text-[#c4b5a5] border-t border-[#ede9e0]/60">
            일기 내용을 바탕으로 자동 생성된 성찰이에요
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-6 px-7 py-4">
      <div className="sm:w-36 shrink-0">
        <span className="text-[11px] font-semibold text-[#c4a882] uppercase tracking-wide">{label}</span>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}
