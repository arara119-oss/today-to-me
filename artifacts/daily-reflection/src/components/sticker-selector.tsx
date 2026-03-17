import { cn } from "@/lib/utils";

export type Sticker = {
  id: string;
  emoji: string;
  label: string;
  group: string;
  bg: string;
  ring: string;
};

export const STICKER_GROUPS: { key: string; label: string }[] = [
  { key: "calm",       label: "차분한"  },
  { key: "energetic",  label: "활기찬"  },
  { key: "struggling", label: "힘든"    },
  { key: "recovering", label: "회복 중" },
  { key: "holding",    label: "버티는"  },
];

export const STICKERS: Sticker[] = [
  // calm
  { id: "차분함",     emoji: "🌿", label: "차분함",    group: "calm",       bg: "#e8f3e8", ring: "#7eba7e" },
  { id: "가벼움",     emoji: "☀️",  label: "가벼움",    group: "calm",       bg: "#fffbe6", ring: "#f0c040" },
  { id: "감사",       emoji: "🌸",  label: "감사",      group: "calm",       bg: "#fff0f5", ring: "#f07aad" },
  // energetic
  { id: "몰입",       emoji: "🔥",  label: "몰입",      group: "energetic",  bg: "#fff0e6", ring: "#f4a460" },
  { id: "희망",       emoji: "✨",  label: "희망",      group: "energetic",  bg: "#fef9ec", ring: "#e8c840" },
  // struggling
  { id: "복잡함",     emoji: "🌧",  label: "복잡함",    group: "struggling", bg: "#ecf0f8", ring: "#8090c0" },
  { id: "생각많음",   emoji: "💭",  label: "생각 많음", group: "struggling", bg: "#f0ecf8", ring: "#9880c0" },
  // recovering
  { id: "지침",       emoji: "🌙",  label: "지침",      group: "recovering", bg: "#f0eef8", ring: "#9090c8" },
  { id: "회복",       emoji: "🌱",  label: "회복",      group: "recovering", bg: "#e6fff2", ring: "#5dcca0" },
  // holding
  { id: "버팀",       emoji: "🪨",  label: "버팀",      group: "holding",    bg: "#f2f2f2", ring: "#a0a0a0" },
];

export function getStickerById(id: string | null): Sticker | undefined {
  if (!id) return undefined;
  return STICKERS.find(s => s.id === id);
}

interface StickerSelectorProps {
  selected: string | null;
  onSelect: (id: string) => void;
  compact?: boolean;
}

export function StickerSelector({ selected, onSelect, compact = false }: StickerSelectorProps) {
  if (compact) {
    return (
      <div className="space-y-3">
        {STICKER_GROUPS.map(group => {
          const groupStickers = STICKERS.filter(s => s.group === group.key);
          return (
            <div key={group.key} className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-semibold text-[#c4a882] uppercase tracking-wide w-12 shrink-0">
                {group.label}
              </span>
              <div className="flex gap-1.5 flex-wrap">
                {groupStickers.map(s => {
                  const isSelected = selected === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => onSelect(isSelected ? "" : s.id)}
                      title={s.label}
                      style={{
                        backgroundColor: s.bg,
                        boxShadow: isSelected ? `0 0 0 2px ${s.ring}` : undefined,
                      }}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-150 text-sm",
                        isSelected
                          ? "scale-[1.05] font-medium text-[#5a4a3f]"
                          : "opacity-70 hover:opacity-100 text-[#7a6a60]"
                      )}
                    >
                      <span>{s.emoji}</span>
                      <span className="text-xs">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {STICKERS.map(s => {
        const isSelected = selected === s.id;
        return (
          <button
            key={s.id}
            onClick={() => onSelect(isSelected ? "" : s.id)}
            style={{
              backgroundColor: s.bg,
              boxShadow: isSelected ? `0 0 0 2.5px ${s.ring}` : undefined,
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-2xl transition-all duration-150 text-left",
              isSelected ? "scale-[1.03]" : "opacity-75 hover:opacity-100"
            )}
          >
            <span className="text-xl">{s.emoji}</span>
            <span className="text-sm font-medium text-[#5a4a3f]">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}
