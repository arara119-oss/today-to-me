import { type Journal } from "@/lib/storage";
import { ChevronDown, RefreshCw, Loader2 } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { cn } from "@/lib/utils";

const PROMPTS = [
  "오늘 무엇을 했나요?",
  "오늘 무엇을 생각했나요?",
  "어떤 감정이 많이 느껴졌나요?",
  "오늘 어떤 고민이 있었나요?",
  "오늘 어떤 성장이 있었나요?",
];

interface JournalSectionProps {
  freeDiary: string;
  journal: Journal;
  onChange: (diary: string) => void;
  onJournalChange: (j: Journal) => void;
  isAnalyzing: boolean;
  hasAnalysis: boolean;
  onReanalyze: () => void;
}

export function JournalSection({
  freeDiary,
  onChange,
  isAnalyzing,
  hasAnalysis,
  onReanalyze,
}: JournalSectionProps) {
  const [isGuidesOpen, setIsGuidesOpen] = useState(false);
  const charCount = freeDiary.trim().length;
  const isLongEnough = charCount >= 20;

  return (
    <div className="space-y-5">
      {/* Section heading */}
      <div>
        <h2 className="font-serif text-2xl font-semibold mb-1">오늘의 일기</h2>
        <p className="text-muted-foreground text-sm">
          자유롭게 써내려가세요 — 쓰고 나면 앱이 자동으로 오늘을 읽어드립니다
        </p>
      </div>

      {/* Main textarea */}
      <div className="relative">
        <textarea
          value={freeDiary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="오늘 하루를 자유롭게 써내려가세요. 무엇을 했는지, 어떤 감정이었는지, 무슨 생각이 들었는지... 형식 없이 편하게."
          className="w-full min-h-[320px] p-7 rounded-3xl bg-[#fdfbf7] border border-[#e8e4db] text-foreground text-[17px] leading-[1.9] font-serif resize-y focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-[inset_0_2px_14px_rgba(0,0,0,0.025)] placeholder:text-muted-foreground/35"
        />
      </div>

      {/* Status bar below textarea */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          {/* Analysis status */}
          {isAnalyzing ? (
            <span className="flex items-center gap-1.5 text-xs text-primary/70">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              일기를 읽는 중...
            </span>
          ) : hasAnalysis && isLongEnough ? (
            <button
              onClick={onReanalyze}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              다시 분석하기
            </button>
          ) : !isLongEnough && charCount > 0 ? (
            <span className="text-xs text-muted-foreground/60">
              조금 더 써주시면 분석이 시작됩니다
            </span>
          ) : null}
        </div>

        {/* Char count */}
        <span className={cn(
          "text-xs transition-colors",
          charCount === 0 ? "text-muted-foreground/30" : "text-muted-foreground/60"
        )}>
          {charCount > 0 ? `${charCount.toLocaleString()}자` : ""}
        </span>
      </div>

      {/* Optional prompt chips — collapsed by default */}
      <Collapsible open={isGuidesOpen} onOpenChange={setIsGuidesOpen}>
        <CollapsibleTrigger className="flex items-center gap-2 text-xs text-muted-foreground/70 hover:text-muted-foreground transition-colors py-1">
          <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", isGuidesOpen && "rotate-180")} />
          <span>무엇을 써야 할지 막막하다면</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="flex flex-wrap gap-2 pt-3">
            {PROMPTS.map((label) => (
              <span
                key={label}
                className="px-3 py-1.5 rounded-full bg-muted/50 text-xs text-foreground/60 font-serif border border-border/30"
              >
                {label}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/50 mt-2 pl-1">
            이 질문들을 참고해 위 공간에 자유롭게 적어보세요.
          </p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
