import { ChevronDown, Loader2, RefreshCw } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { cn } from "@/lib/utils";

const PROMPTS = [
  "오늘 무슨 일이 있었나요?",
  "어떤 감정이 많이 올라왔나요?",
  "무엇이 마음에 걸렸나요?",
  "오늘 가장 인상 깊었던 순간은?",
  "내 안에서 어떤 변화가 있었나요?",
];

interface Props {
  freeDiary: string;
  onChange: (v: string) => void;
  isAnalyzing: boolean;
  hasAnalysis: boolean;
  onReanalyze: () => void;
}

export function JournalSection({ freeDiary, onChange, isAnalyzing, hasAnalysis, onReanalyze }: Props) {
  const [open, setOpen] = useState(false);
  const charCount = freeDiary.trim().length;
  const isLongEnough = charCount >= 20;

  return (
    <div className="space-y-4">
      <textarea
        value={freeDiary}
        onChange={e => onChange(e.target.value)}
        placeholder="오늘 하루를 자유롭게 써내려가세요.&#10;무엇을 했는지, 어떤 감정이었는지, 어떤 생각이 들었는지...&#10;형식 없이, 편하게."
        className="w-full min-h-[280px] p-6 rounded-3xl bg-white/70 border border-[#e8e4db] text-[#3d2e25] text-[16px] leading-[1.95] font-serif resize-y focus:outline-none focus:ring-2 focus:ring-[#c4a882]/30 focus:bg-white transition-all placeholder:text-[#c4b5a5]/60 shadow-[0_2px_16px_rgba(139,111,94,0.06)]"
      />

      {/* Status + char count row */}
      <div className="flex items-center justify-between px-1">
        <div>
          {isAnalyzing ? (
            <span className="flex items-center gap-1.5 text-xs text-[#8b6f5e]/70">
              <Loader2 className="w-3 h-3 animate-spin" />
              읽는 중이에요...
            </span>
          ) : hasAnalysis && isLongEnough ? (
            <button
              onClick={onReanalyze}
              className="flex items-center gap-1 text-xs text-[#b5a396] hover:text-[#8b6f5e] transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              다시 정리하기
            </button>
          ) : !isLongEnough && charCount > 0 ? (
            <span className="text-xs text-[#c4b5a5]">조금 더 써주시면 자동으로 정리해드려요</span>
          ) : null}
        </div>
        {charCount > 0 && (
          <span className="text-[11px] text-[#c4b5a5]">{charCount.toLocaleString()}자</span>
        )}
      </div>

      {/* Optional guide prompts */}
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className="flex items-center gap-1.5 text-xs text-[#c4b5a5] hover:text-[#8b6f5e] transition-colors py-1">
          <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", open && "rotate-180")} />
          뭘 써야 할지 막막하다면
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="flex flex-wrap gap-2 pt-3 pb-1">
            {PROMPTS.map(p => (
              <span key={p}
                className="px-3 py-1.5 rounded-full bg-[#f5f0e8] text-xs text-[#8b6f5e] font-serif border border-[#e8e0d5]"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-[#c4b5a5] mt-2 pl-1">
            이 질문들을 힌트 삼아 위 공간에 자유롭게 적어보세요.
          </p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
