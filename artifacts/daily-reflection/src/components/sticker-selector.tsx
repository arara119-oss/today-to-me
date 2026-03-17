import { cn } from "@/lib/utils";

export const STICKERS = [
  { id: "평온함",   emoji: "🌿", label: "평온함",  bg: "#e8f3e8", ring: "#7eba7e" },
  { id: "몰입",     emoji: "🔥", label: "몰입",    bg: "#fff0e6", ring: "#f4a460" },
  { id: "감정기복", emoji: "🌊", label: "감정기복", bg: "#e6f2ff", ring: "#7ab8f5" },
  { id: "회복",     emoji: "🌱", label: "회복",    bg: "#e6fff2", ring: "#5dcca0" },
  { id: "뿌듯함",   emoji: "✨", label: "뿌듯함",  bg: "#fffbe6", ring: "#f0c040" },
  { id: "혼란",     emoji: "🌀", label: "혼란",    bg: "#f2e6ff", ring: "#b07ee0" },
  { id: "감사",     emoji: "🙏", label: "감사",    bg: "#fff0f5", ring: "#f07aad" },
  { id: "버팀",     emoji: "🪨", label: "버팀",    bg: "#f2f2f2", ring: "#a0a0a0" },
  { id: "희망",     emoji: "🌅", label: "희망",    bg: "#fff5e6", ring: "#f4a45a" },
];

interface StickerSelectorProps {
  selected: string | null;
  onSelect: (id: string) => void;
  compact?: boolean;
}

export function StickerSelector({ selected, onSelect, compact = false }: StickerSelectorProps) {
  if (compact) {
    return (
      <div className="flex flex-wrap gap-2">
        {STICKERS.map((s) => {
          const isSelected = selected === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(isSelected ? "" : s.id)}
              title={s.label}
              style={{
                backgroundColor: s.bg,
                boxShadow: isSelected ? `0 0 0 2.5px ${s.ring}` : undefined,
              }}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-200 text-sm",
                isSelected
                  ? "border-transparent scale-[1.04] font-medium text-[#5a4a3f]"
                  : "border-transparent opacity-70 hover:opacity-100 text-[#7a6a60]"
              )}
            >
              <span>{s.emoji}</span>
              <span className="text-xs">{s.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {STICKERS.map((s) => {
          const isSelected = selected === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(isSelected ? "" : s.id)}
              style={{
                backgroundColor: s.bg,
                boxShadow: isSelected ? `0 0 0 3px ${s.ring}` : undefined,
              }}
              className={cn(
                "flex flex-col items-center justify-center py-5 px-3 rounded-3xl border transition-all duration-200",
                isSelected
                  ? "border-transparent scale-[1.04]"
                  : "border-transparent opacity-70 hover:opacity-100 hover:scale-[1.02]"
              )}
            >
              <span className="text-3xl mb-2">{s.emoji}</span>
              <span className="text-xs font-medium text-[#6b5a50]">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
