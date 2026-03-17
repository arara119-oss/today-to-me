import { type Journal } from "@/lib/storage";

const PROMPTS = [
  { key: "didToday" as keyof Journal, label: "오늘 무엇을 했나요?" },
  { key: "thoughtAbout" as keyof Journal, label: "오늘 무엇을 생각했나요?" },
  { key: "concerns" as keyof Journal, label: "오늘 어떤 고민이 있었나요?" },
  { key: "conclusion" as keyof Journal, label: "결론에 도달했나요?" },
  { key: "growth" as keyof Journal, label: "오늘 어떤 성장이 있었나요?" },
];

export function JournalSection({ journal, onChange }: { journal: Journal, onChange: (j: Journal) => void }) {
  return (
    <div className="space-y-8 mt-12">
      <div className="mb-6">
        <h2 className="font-serif text-2xl font-semibold mb-2">하루 일기</h2>
        <p className="text-muted-foreground text-sm">스스로에게 질문을 던지며 오늘 하루를 차분히 돌아봅니다.</p>
      </div>

      {PROMPTS.map(({ key, label }) => (
        <div key={key} className="group">
          <label className="block font-serif text-lg text-foreground/90 mb-3 group-focus-within:text-primary transition-colors">
            {label}
          </label>
          <textarea
            value={journal[key]}
            onChange={(e) => onChange({ ...journal, [key]: e.target.value })}
            placeholder="이곳에 편하게 적어보세요..."
            className="w-full min-h-[100px] p-4 rounded-2xl bg-card border border-border/50 text-foreground text-base leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all shadow-sm group-hover:shadow-md placeholder:text-muted-foreground/60"
          />
        </div>
      ))}
    </div>
  );
}
