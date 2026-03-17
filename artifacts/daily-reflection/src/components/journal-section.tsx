import { type Journal } from "@/lib/storage";
import { ChevronDown, Sparkles } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { cn } from "@/lib/utils";

const PROMPTS = [
  { key: "didToday" as keyof Journal, label: "오늘 무엇을 했나요?" },
  { key: "thoughtAbout" as keyof Journal, label: "오늘 무엇을 생각했나요?" },
  { key: "concerns" as keyof Journal, label: "오늘 어떤 고민이 있었나요?" },
  { key: "conclusion" as keyof Journal, label: "결론에 도달했나요?" },
  { key: "growth" as keyof Journal, label: "오늘 어떤 성장이 있었나요?" },
];

export function JournalSection({ 
  freeDiary, 
  journal, 
  onChange, 
  onJournalChange, 
  onAnalyze 
}: { 
  freeDiary: string, 
  journal: Journal, 
  onChange: (diary: string) => void, 
  onJournalChange: (j: Journal) => void, 
  onAnalyze: () => void 
}) {
  const [isGuidesOpen, setIsGuidesOpen] = useState(false);

  return (
    <div className="space-y-6 mt-12">
      <div className="mb-4">
        <h2 className="font-serif text-2xl font-semibold mb-2">오늘의 일기</h2>
        <p className="text-muted-foreground text-sm">자유롭게 오늘을 써내려가세요</p>
      </div>

      <div className="relative group">
        <textarea
          value={freeDiary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="오늘 하루를 자유롭게 써내려가세요. 무엇을 했는지, 어떤 감정이었는지, 무슨 생각이 들었는지..."
          className="w-full min-h-[300px] p-6 rounded-3xl bg-[#fdfbf7] border border-[#e8e4db] text-foreground text-lg leading-[1.8] font-serif resize-y focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="flex justify-end">
        <button 
          onClick={onAnalyze}
          disabled={!freeDiary.trim()}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:pointer-events-none disabled:hover:translate-y-0"
        >
          <Sparkles className="w-4 h-4" />
          분석 생성하기
        </button>
      </div>

      <Collapsible open={isGuidesOpen} onOpenChange={setIsGuidesOpen} className="mt-8 border rounded-2xl bg-card/50 overflow-hidden">
        <CollapsibleTrigger className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors">
          <span className="font-medium text-muted-foreground">가이드 질문 보기 (선택사항)</span>
          <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform duration-300", isGuidesOpen && "rotate-180")} />
        </CollapsibleTrigger>
        <CollapsibleContent className="p-4 pt-0 space-y-6 border-t">
          <div className="pt-4 space-y-6">
            {PROMPTS.map(({ key, label }) => (
              <div key={key} className="group">
                <label className="block font-serif text-base text-foreground/80 mb-2">
                  {label}
                </label>
                <textarea
                  value={journal[key] || ""}
                  onChange={(e) => onJournalChange({ ...journal, [key]: e.target.value })}
                  placeholder="간단히 적어보세요..."
                  className="w-full min-h-[80px] p-3 rounded-xl bg-card border border-border/50 text-base resize-y focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/40"
                />
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}