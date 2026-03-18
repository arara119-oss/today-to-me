import { type Closing } from "@/lib/storage";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const FIELDS: {
  key: keyof Closing;
  label: string;
  placeholder: string;
  rows?: number;
  hint?: string;
}[] = [
  {
    key: "oneSentence",
    label: "하루 한마디",
    placeholder: "오늘을 한 문장으로 표현한다면...",
    rows: 2,
  },
  {
    key: "editSuggestion",
    label: "첨삭 제안",
    placeholder: "오늘 일기를 조금 다듬어볼게요. 자동으로 채워드릴게요...",
    rows: 3,
    hint: "일기 내용을 바탕으로 자동으로 정리해드려요",
  },
  {
    key: "affirmation",
    label: "자기확언",
    placeholder: "나는 오늘도...",
    rows: 2,
  },
  {
    key: "praise",
    label: "자기칭찬",
    placeholder: "오늘 내가 가장 잘한 점은...",
    rows: 2,
  },
  {
    key: "tomorrowPlan",
    label: "내일의 작은 액션",
    placeholder: "내일 딱 한 가지만 한다면...",
    rows: 2,
  },
];

interface Props {
  closing: Closing;
  onChange: (c: Closing) => void;
  onSuggest: () => void;
  hasSuggestion: boolean;
}

export function ClosingSection({ closing, onChange, onSuggest, hasSuggestion }: Props) {
  return (
    <div className="space-y-4">
      {hasSuggestion && (
        <div className="flex justify-end">
          <button
            onClick={onSuggest}
            className="flex items-center gap-1.5 text-xs text-[#8b6f5e] hover:text-[#6b5047] bg-[#f0e8df] hover:bg-[#e8ddd4] px-3.5 py-2 rounded-full transition-all font-medium"
          >
            <Sparkles className="w-3 h-3" />
            자동으로 채워보기
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {FIELDS.map(({ key, label, placeholder, rows = 2, hint }) => {
          const isWide = key === "editSuggestion" || key === "oneSentence";
          return (
            <ClosingField
              key={key}
              label={label}
              value={closing[key] ?? ""}
              placeholder={placeholder}
              rows={rows}
              hint={hint}
              wide={isWide}
              onChange={v => onChange({ ...closing, [key]: v })}
            />
          );
        })}
      </div>
    </div>
  );
}

function ClosingField({
  label,
  value,
  placeholder,
  rows,
  hint,
  wide,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  rows: number;
  hint?: string;
  wide?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <div className={cn(
      "rounded-2xl bg-white/60 border border-[#e8e4db] overflow-hidden hover:border-[#d4c8bc] transition-colors",
      wide && "sm:col-span-2"
    )}>
      <div className="px-4 pt-3 pb-1 flex items-center justify-between">
        <label className="text-[11px] font-semibold text-[#c4a882] tracking-wide uppercase">
          {label}
        </label>
        {hint && (
          <span className="text-[10px] text-[#d5ccc4]">{hint}</span>
        )}
      </div>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 pb-4 pt-1 text-[14px] font-serif leading-relaxed bg-transparent resize-none focus:outline-none text-[#3d2e25] placeholder:text-[#d5ccc4]"
      />
    </div>
  );
}
