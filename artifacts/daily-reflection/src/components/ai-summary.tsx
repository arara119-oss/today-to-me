import { type Journal } from "@/lib/storage";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function AiSummary({ journal, isGenerated, onGenerate }: { journal: Journal, isGenerated: boolean, onGenerate: () => void }) {
  
  if (!isGenerated) {
    return (
      <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <h3 className="font-serif text-xl font-medium">오늘의 성찰 요약</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          작성하신 일기를 바탕으로 오늘 하루의 의미를 예쁘게 정리해 드립니다.
        </p>
        <button 
          onClick={onGenerate}
          className="mt-4 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          요약 생성하기
        </button>
      </div>
    );
  }

  // Simulated content generation based on inputs
  const combinedThoughts = [journal.didToday, journal.thoughtAbout].filter(Boolean).join(" ");
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-12 relative overflow-hidden rounded-3xl p-8 border bg-card shadow-xl"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
      
      <div className="relative z-10 flex items-center gap-3 mb-8 pb-6 border-b border-border/50">
        <Sparkles className="w-6 h-6 text-primary" />
        <h3 className="font-serif text-2xl font-semibold">오늘의 성찰 요약</h3>
      </div>

      <div className="space-y-8 relative z-10">
        <div>
          <h4 className="text-sm font-bold text-primary tracking-wider uppercase mb-2">오늘의 생각</h4>
          <p className="text-foreground/90 leading-relaxed">
            {combinedThoughts || "특별히 기록된 생각이 없습니다."}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-accent tracking-wider uppercase mb-2">고민과 질문</h4>
          <p className="text-foreground/90 leading-relaxed italic border-l-2 border-accent/30 pl-4">
            {journal.concerns || "오늘은 평온한 하루였습니다."}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-blue-500 tracking-wider uppercase mb-2">결론 및 미해결 과제</h4>
          <p className="text-foreground/90 leading-relaxed">
            {journal.conclusion || "아직 결론을 내리지 못한 부분도 내일의 나에게 맡겨봅니다."}
          </p>
        </div>

        <div className="bg-primary/5 p-6 rounded-2xl">
          <h4 className="text-sm font-bold text-primary tracking-wider uppercase mb-2 flex items-center gap-2">
            🌱 오늘의 성장
          </h4>
          <p className="text-foreground/90 font-medium">
            {journal.growth || "하루를 무사히 보낸 것만으로도 훌륭한 성장입니다."}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
