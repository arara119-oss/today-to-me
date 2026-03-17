import { type Closing } from "@/lib/storage";
import { Sparkles } from "lucide-react";

const ITEMS = [
  { key: "oneSentence" as keyof Closing, label: "오늘 하루를 마무리하는 한 문장", placeholder: "오늘은 어떤 하루였나요?" },
  { key: "encouragement" as keyof Closing, label: "나에게 보내는 응원 메시지", placeholder: "수고한 나에게 한마디..." },
  { key: "tomorrowPlan" as keyof Closing, label: "내일을 위한 작은 실천 계획", placeholder: "내일은 무엇을 해볼까요?" },
  { key: "affirmation" as keyof Closing, label: "나 자신에게 전하는 확언", placeholder: "나는..." },
  { key: "praise" as keyof Closing, label: "오늘의 자기 칭찬", placeholder: "오늘 내가 가장 잘한 점은?" },
];

export function ClosingSection({ closing, onChange, onSuggest, hasSuggestion }: { closing: Closing, onChange: (c: Closing) => void, onSuggest: () => void, hasSuggestion: boolean }) {
  return (
    <div className="mt-16 pt-12 border-t">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold mb-2">하루 마무리</h2>
          <p className="text-muted-foreground text-sm">잠들기 전, 마음을 정돈하며 하루의 문을 닫습니다.</p>
        </div>
        {hasSuggestion && (
          <button 
            onClick={onSuggest}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
          >
            <Sparkles className="w-4 h-4" />
            제안 불러오기
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {ITEMS.map(({ key, label, placeholder }, idx) => (
          <div key={key} className={idx === 0 ? "sm:col-span-2" : ""}>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              {label}
            </label>
            <textarea
              value={closing[key]}
              onChange={(e) => onChange({ ...closing, [key]: e.target.value })}
              placeholder={placeholder}
              className="w-full min-h-[60px] px-4 py-3 rounded-xl bg-card border border-border/50 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all shadow-sm resize-y"
            />
          </div>
        ))}
      </div>
    </div>
  );
}