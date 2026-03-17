import { type Closing } from "@/lib/storage";

const ITEMS = [
  { key: "oneSentence" as keyof Closing, label: "오늘 하루를 마무리하는 한 문장", placeholder: "오늘은 어떤 하루였나요?" },
  { key: "encouragement" as keyof Closing, label: "나에게 보내는 응원 메시지", placeholder: "수고한 나에게 한마디..." },
  { key: "tomorrowPlan" as keyof Closing, label: "내일을 위한 작은 실천 계획", placeholder: "내일은 무엇을 해볼까요?" },
  { key: "affirmation" as keyof Closing, label: "나 자신에게 전하는 확언", placeholder: "나는..." },
  { key: "praise" as keyof Closing, label: "오늘의 자기 칭찬", placeholder: "오늘 내가 가장 잘한 점은?" },
];

export function ClosingSection({ closing, onChange }: { closing: Closing, onChange: (c: Closing) => void }) {
  return (
    <div className="mt-16 pt-12 border-t">
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold mb-2">하루 마무리</h2>
        <p className="text-muted-foreground text-sm">잠들기 전, 마음을 정돈하며 하루의 문을 닫습니다.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {ITEMS.map(({ key, label, placeholder }, idx) => (
          <div key={key} className={idx === 0 ? "sm:col-span-2" : ""}>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              {label}
            </label>
            <input
              type="text"
              value={closing[key]}
              onChange={(e) => onChange({ ...closing, [key]: e.target.value })}
              placeholder={placeholder}
              className="w-full px-4 py-3 rounded-xl bg-card border border-border/50 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all shadow-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
