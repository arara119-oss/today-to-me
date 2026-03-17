import { cn } from "@/lib/utils";

const STICKERS = [
  { id: "평온함", emoji: "🌿", label: "평온함", bg: "bg-[#e8f3e8] border-[#c2e0c2]" },
  { id: "몰입", emoji: "🔥", label: "몰입", bg: "bg-[#fff0e6] border-[#ffd6b3]" },
  { id: "감정기복", emoji: "🌊", label: "감정기복", bg: "bg-[#e6f2ff] border-[#b3d9ff]" },
  { id: "회복", emoji: "🌱", label: "회복", bg: "bg-[#e6fff2] border-[#b3ffd9]" },
  { id: "뿌듯함", emoji: "✨", label: "뿌듯함", bg: "bg-[#fffbe6] border-[#ffe6b3]" },
  { id: "혼란", emoji: "🌀", label: "혼란", bg: "bg-[#f2e6ff] border-[#d9b3ff]" },
  { id: "감사", emoji: "🙏", label: "감사", bg: "bg-[#fff0f5] border-[#ffb3d1]" },
  { id: "버팀", emoji: "🪨", label: "버팀", bg: "bg-[#f2f2f2] border-[#d9d9d9]" },
  { id: "희망", emoji: "🌅", label: "희망", bg: "bg-[#fff5e6] border-[#ffccb3]" },
];

export function StickerSelector({ selected, onSelect }: { selected: string | null, onSelect: (id: string) => void }) {
  return (
    <div className="mt-12 mb-8">
      <h3 className="font-serif text-2xl font-semibold mb-2">오늘의 조각</h3>
      <p className="text-muted-foreground text-sm mb-6">오늘 하루를 가장 잘 표현하는 스티커를 골라주세요.</p>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {STICKERS.map((sticker) => {
          const isSelected = selected === sticker.id;
          return (
            <button
              key={sticker.id}
              onClick={() => onSelect(sticker.id)}
              className={cn(
                "flex flex-col items-center justify-center py-6 px-4 rounded-3xl transition-all duration-300 border-[3px]",
                sticker.bg,
                isSelected 
                  ? "ring-4 ring-primary/20 shadow-lg scale-105" 
                  : "hover:shadow-md opacity-80 hover:opacity-100 border-transparent hover:border-black/5"
              )}
            >
              <span className="text-4xl mb-3 drop-shadow-sm">{sticker.emoji}</span>
              <span className="text-sm font-medium text-foreground/80">{sticker.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}