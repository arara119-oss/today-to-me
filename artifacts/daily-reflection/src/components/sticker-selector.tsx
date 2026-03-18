import { cn } from "@/lib/utils";
import type { DiaryAnalysis } from "@/lib/storage";

export type Sticker = {
  id: string;
  emoji: string;
  label: string;
  group: string;
  bg: string;
  ring: string;
};

export const STICKER_GROUPS: { key: string; label: string }[] = [
  { key: "calm",    label: "안정/편안"     },
  { key: "pos",     label: "긍정/에너지"   },
  { key: "focus",   label: "몰입/집중"     },
  { key: "wave",    label: "감정의 흔들림" },
  { key: "hard",    label: "버팀/힘듦"     },
  { key: "recover", label: "회복/정리"     },
];

export const STICKERS: Sticker[] = [
  // 안정/편안
  { id: "차분",    emoji: "🌿",  label: "차분",    group: "calm",    bg: "#eaf3e8", ring: "#7eba7e" },
  { id: "여유",    emoji: "🍵",  label: "여유",    group: "calm",    bg: "#f5f0e6", ring: "#c8a87a" },
  { id: "감사",    emoji: "🌸",  label: "감사",    group: "calm",    bg: "#fff0f5", ring: "#f07aad" },
  // 긍정/에너지
  { id: "가벼움",  emoji: "☀️",  label: "가벼움",  group: "pos",     bg: "#fffbe6", ring: "#f0c040" },
  { id: "희망",    emoji: "✨",  label: "희망",    group: "pos",     bg: "#fef9ec", ring: "#e8c840" },
  { id: "뿌듯",    emoji: "🏁",  label: "뿌듯",    group: "pos",     bg: "#eef4ff", ring: "#7090d8" },
  // 몰입/집중
  { id: "몰입",    emoji: "🔥",  label: "몰입",    group: "focus",   bg: "#fff0e6", ring: "#f4a460" },
  { id: "바쁨",    emoji: "⚡",  label: "바쁨",    group: "focus",   bg: "#fafae6", ring: "#d8c840" },
  { id: "집중",    emoji: "📌",  label: "집중",    group: "focus",   bg: "#f2eeff", ring: "#9880c0" },
  // 감정의 흔들림
  { id: "복잡",    emoji: "🌧",  label: "복잡",    group: "wave",    bg: "#ecf0f8", ring: "#8090c0" },
  { id: "생각많음",emoji: "💭",  label: "생각 많음",group: "wave",   bg: "#f0ecf8", ring: "#9880c0" },
  { id: "예민",    emoji: "🫧",  label: "예민",    group: "wave",    bg: "#f5ecf5", ring: "#c080c0" },
  // 버팀/힘듦
  { id: "버팀",    emoji: "🪨",  label: "버팀",    group: "hard",    bg: "#f2f2f2", ring: "#a0a0a0" },
  { id: "지침",    emoji: "🌙",  label: "지침",    group: "hard",    bg: "#f0eef8", ring: "#9090c8" },
  // 회복/정리
  { id: "회복",    emoji: "🌱",  label: "회복",    group: "recover", bg: "#e6fff2", ring: "#5dcca0" },
  { id: "정리됨",  emoji: "🧹",  label: "정리됨",  group: "recover", bg: "#f0f5ee", ring: "#80b880" },
];

export function getStickerById(id: string | null): Sticker | undefined {
  if (!id) return undefined;
  return STICKERS.find(s => s.id === id);
}

// Suggest 2-3 stickers based on analysis emotions
export function suggestStickers(analysis: DiaryAnalysis): string[] {
  const map: Record<string, string[]> = {
    "기쁨/행복":  ["가벼움", "뿌듯"],
    "피로/지침":  ["지침",   "버팀"],
    "불안/걱정":  ["복잡",   "생각많음"],
    "슬픔":       ["버팀",   "지침"],
    "몰입/집중":  ["몰입",   "집중"],
    "혼란":       ["복잡",   "예민"],
    "성장/배움":  ["정리됨", "회복"],
    "차분함":     ["차분",   "여유"],
  };

  const suggested = new Set<string>();
  for (const emotion of analysis.emotions) {
    const matches = map[emotion] ?? [];
    for (const m of matches) {
      suggested.add(m);
      if (suggested.size >= 3) break;
    }
    if (suggested.size >= 3) break;
  }
  if (suggested.size === 0) suggested.add("차분");
  return [...suggested].slice(0, 3);
}

interface StickerSelectorProps {
  selected: string | null;
  onSelect: (id: string) => void;
  compact?: boolean;
  suggested?: string[];
}

export function StickerSelector({
  selected, onSelect, compact = false, suggested = []
}: StickerSelectorProps) {
  if (compact) {
    return (
      <div className="space-y-3">
        {STICKER_GROUPS.map(group => {
          const groupStickers = STICKERS.filter(s => s.group === group.key);
          return (
            <div key={group.key} className="flex items-start gap-3">
              <span className="text-[10px] font-semibold text-[#c4a882] uppercase tracking-wide w-14 shrink-0 pt-2 leading-tight">
                {group.label}
              </span>
              <div className="flex gap-1.5 flex-wrap">
                {groupStickers.map(s => {
                  const isSelected = selected === s.id;
                  const isSuggested = suggested.includes(s.id) && !selected;
                  return (
                    <button
                      key={s.id}
                      onClick={() => onSelect(isSelected ? "" : s.id)}
                      title={isSuggested ? `${s.label} (추천)` : s.label}
                      style={{
                        backgroundColor: s.bg,
                        boxShadow: isSelected
                          ? `0 0 0 2.5px ${s.ring}`
                          : isSuggested
                          ? `0 0 0 1.5px ${s.ring}80`
                          : undefined,
                      }}
                      className={cn(
                        "relative flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-150 text-sm",
                        isSelected   ? "scale-[1.05] font-semibold text-[#5a4a3f]" :
                        isSuggested  ? "opacity-90 text-[#5a4a3f]" :
                                       "opacity-60 hover:opacity-100 text-[#7a6a60]"
                      )}
                    >
                      <span>{s.emoji}</span>
                      <span className="text-xs">{s.label}</span>
                      {isSuggested && (
                        <span className="absolute -top-1.5 -right-1 text-[8px] bg-[#c4a882] text-white px-1 rounded-full leading-4 font-bold">
                          추천
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {suggested.length > 0 && !selected && (
          <p className="text-[11px] text-[#c4b5a5] pl-[68px]">
            일기 내용을 바탕으로 추천한 기분이에요
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {STICKERS.map(s => {
        const isSelected = selected === s.id;
        const isSuggested = suggested.includes(s.id) && !selected;
        return (
          <button
            key={s.id}
            onClick={() => onSelect(isSelected ? "" : s.id)}
            style={{
              backgroundColor: s.bg,
              boxShadow: isSelected ? `0 0 0 2.5px ${s.ring}` :
                         isSuggested ? `0 0 0 1.5px ${s.ring}80` : undefined,
            }}
            className={cn(
              "relative flex items-center gap-2 px-3 py-2.5 rounded-2xl transition-all duration-150 text-left",
              isSelected ? "scale-[1.03]" :
              isSuggested ? "opacity-90" : "opacity-65 hover:opacity-100"
            )}
          >
            <span className="text-xl">{s.emoji}</span>
            <span className="text-sm font-medium text-[#5a4a3f]">{s.label}</span>
            {isSuggested && (
              <span className="absolute top-1 right-2 text-[8px] bg-[#c4a882] text-white px-1.5 py-0.5 rounded-full font-bold">
                추천
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
