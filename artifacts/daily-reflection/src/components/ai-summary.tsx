import { type DiaryAnalysis } from "@/lib/storage";
import { Sparkles, Activity, MessageCircle, AlertCircle, Target, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export function AiSummary({ analysis, isVisible }: { analysis: DiaryAnalysis | null, isVisible: boolean }) {
  if (!isVisible || !analysis) {
    return null;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-12 overflow-hidden rounded-3xl border border-primary/10 bg-[#fdfaf6] shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
    >
      <div className="p-6 border-b border-primary/10 bg-primary/5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-serif text-lg font-semibold text-primary">✦ 오늘의 성찰 요약</h3>
      </div>

      <div className="p-2 sm:p-6 flex flex-col gap-1">
        <SummaryRow icon={<Activity className="w-4 h-4" />} label="오늘의 상태" value={analysis.statusSummary} />
        <SummaryRow icon={<MessageCircle className="w-4 h-4" />} label="드러난 감정" value={analysis.emotions.join(" · ")} />
        <SummaryRow icon={<AlertCircle className="w-4 h-4" />} label="주요 고민" value={analysis.mainWorries} />
        <SummaryRow icon={<Target className="w-4 h-4" />} label="의미 있는 포인트" value={analysis.meaningfulPoint} />
        <SummaryRow icon={<CheckCircle className="w-4 h-4" />} label="결론 또는 미해결" value={analysis.conclusionOrOpen} />
      </div>

      <div className="p-4 bg-muted/20 text-center text-xs text-muted-foreground border-t border-primary/5">
        * 일기 내용을 바탕으로 자동 생성된 성찰입니다
      </div>
    </motion.div>
  );
}

function SummaryRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 py-4 px-4 hover:bg-black/5 rounded-2xl transition-colors">
      <div className="flex items-center gap-2 w-36 shrink-0 text-muted-foreground">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex-1 text-foreground/90 font-serif leading-relaxed text-[15px]">
        {value}
      </div>
    </div>
  );
}