import { useEffect, useState, useRef } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useDailyRecord, useSaveRecord } from "@/hooks/use-reflection";
import { JournalSection } from "@/components/journal-section";
import { AiSummary } from "@/components/ai-summary";
import { ClosingSection } from "@/components/closing-section";
import { StickerSelector, suggestStickers } from "@/components/sticker-selector";
import { storage } from "@/lib/storage";
import { analyzeDiary, suggestClosing } from "@/lib/analyze";
import { Loader2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const TODAY = "2026-03-17";
const MIN_LENGTH = 20;
const ANALYZE_DELAY = 2500;

function greeting(): string {
  const h = new Date().getHours();
  if (h < 6)  return "늦은 밤에도 나를 돌보는 시간을 가지고 있군요 🌙";
  if (h < 12) return "좋은 아침이에요. 오늘도 천천히 시작해봐요 ☀️";
  if (h < 17) return "오후도 잘 지내고 있나요? 잠깐 멈춰봐요 🍵";
  if (h < 21) return "하루가 저물고 있어요. 오늘을 돌아볼 시간이에요 🌿";
  return "오늘 하루 수고 많았어요. 천천히 마무리해봐요 ✦";
}

function StepLabel({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span className="w-6 h-6 rounded-full bg-[#ede5db] text-[#8b6f5e] text-[11px] font-bold flex items-center justify-center shrink-0">
        {n}
      </span>
      <h2 className="font-serif text-xl font-semibold text-[#3d2e25]">{title}</h2>
    </div>
  );
}

export default function TodayPage() {
  const { data: initialRecord, isLoading } = useDailyRecord(TODAY);
  const saveMutation = useSaveRecord();

  const [record, setRecord] = useState(initialRecord);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const saveTimer = useRef<NodeJS.Timeout | null>(null);
  const analyzeTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => { storage.seedSampleData(); }, []);

  useEffect(() => {
    if (initialRecord && !record) setRecord(initialRecord);
  }, [initialRecord, record]);

  // Auto-save 2 s after any change
  useEffect(() => {
    if (!record || !initialRecord) return;
    if (JSON.stringify(record) === JSON.stringify(initialRecord)) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => doSave(record), 2000);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [record]);

  // Auto-analyze 2.5 s after diary text changes
  useEffect(() => {
    if (!record) return;
    const text = record.freeDiary ?? "";
    if (analyzeTimer.current) clearTimeout(analyzeTimer.current);
    if (text.trim().length < MIN_LENGTH) return;

    analyzeTimer.current = setTimeout(() => {
      setIsAnalyzing(true);
      setTimeout(() => {
        const analysis = analyzeDiary(text);
        setRecord(prev => prev ? { ...prev, analysis, summaryGenerated: true } : prev);
        setIsAnalyzing(false);
      }, 700);
    }, ANALYZE_DELAY);

    return () => { if (analyzeTimer.current) clearTimeout(analyzeTimer.current); };
  }, [record?.freeDiary]);

  const doSave = (r = record) => {
    if (!r) return;
    setSaveStatus("saving");
    saveMutation.mutate(r, {
      onSuccess: () => {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      },
    });
  };

  const handleReanalyze = () => {
    if (!record?.freeDiary?.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const analysis = analyzeDiary(record.freeDiary);
      setRecord(prev => prev ? { ...prev, analysis, summaryGenerated: true } : prev);
      setIsAnalyzing(false);
    }, 700);
  };

  const handleSuggestClosing = () => {
    if (!record?.analysis) return;
    const suggested = suggestClosing(record.analysis, record.closing);
    setRecord(prev => prev ? { ...prev, closing: suggested } : prev);
  };

  if (isLoading || !record) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#c4b5a5]" />
      </div>
    );
  }

  const dateObj = new Date(record.date);
  const suggestedStickerIds = record.analysis ? suggestStickers(record.analysis) : [];

  return (
    <div>
      {/* ── Page header ───────────────────────────────────────────────────── */}
      <header className="mb-10 pb-7 border-b border-[#e8e4db]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#c4a882] uppercase mb-2">
              {format(dateObj, 'yyyy년 M월', { locale: ko })}
            </p>
            <h1 className="text-4xl sm:text-[44px] font-serif font-bold text-[#3d2e25] leading-[1.1] mb-3">
              {format(dateObj, 'd일 EEEE', { locale: ko })}
            </h1>
            <p className="text-[13px] text-[#b5a396] font-serif leading-snug">
              오늘을 천천히 돌아보는 시간
            </p>
          </div>
          <button
            onClick={() => doSave(record)}
            disabled={saveStatus === "saving"}
            className={cn(
              "shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all mt-1",
              saveStatus === "saved"
                ? "bg-[#d4ecd4] text-[#4a8a4a]"
                : "bg-[#f0e8df] text-[#8b6f5e] hover:bg-[#e8ddd4]"
            )}
          >
            {saveStatus === "saving" && <Loader2 className="w-3 h-3 animate-spin" />}
            {saveStatus === "saved" && <Check className="w-3 h-3" />}
            {saveStatus === "saving" ? "저장 중" : saveStatus === "saved" ? "저장됨" : "저장하기"}
          </button>
        </div>

        {/* Daily greeting */}
        <div className="mt-4 px-4 py-3 rounded-2xl bg-[#fdf5ec] border border-[#ede5d8]">
          <p className="text-[13px] text-[#9a7a6a] font-serif">{greeting()}</p>
        </div>
      </header>

      {/* ── Step 1: 오늘 한눈에 보기 ─────────────────────────────────────── */}
      <section className="mb-14">
        <StepLabel n={1} title="오늘 한눈에 보기" />

        <div className="mb-5">
          <label className="block text-[11px] font-semibold text-[#c4a882] uppercase tracking-wide mb-2">
            오늘 일정 메모
          </label>
          <textarea
            value={record.memo}
            onChange={e => setRecord({ ...record, memo: e.target.value })}
            placeholder="오늘 중요한 일정이나 할 일을 가볍게 메모해두세요..."
            rows={2}
            className="w-full px-5 py-3.5 rounded-2xl bg-white/60 border border-[#e8e4db] text-[#3d2e25] text-[14px] font-serif leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[#c4a882]/20 focus:bg-white transition-all placeholder:text-[#d5ccc4]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#c4a882] uppercase tracking-wide mb-3">
            지금 기분
          </label>
          <StickerSelector
            selected={record.sticker}
            onSelect={sticker => setRecord({ ...record, sticker: sticker || null })}
            compact
            suggested={suggestedStickerIds}
          />
        </div>
      </section>

      {/* ── Step 2: 자유 일기 쓰기 ───────────────────────────────────────── */}
      <section className="mb-14">
        <StepLabel n={2} title="자유 일기 쓰기" />
        <p className="text-sm text-[#b5a396] font-serif mb-5 -mt-2">
          형식 없이 자유롭게 써내려가세요 — 쓰고 나면 앱이 자동으로 오늘을 읽어드립니다
        </p>
        <JournalSection
          freeDiary={record.freeDiary ?? ""}
          onChange={freeDiary => setRecord({ ...record, freeDiary })}
          isAnalyzing={isAnalyzing}
          hasAnalysis={record.summaryGenerated}
          onReanalyze={handleReanalyze}
        />
      </section>

      {/* ── Step 3: 자동 분석 결과 ───────────────────────────────────────── */}
      <AnimatePresence>
        {(isAnalyzing || record.summaryGenerated) && (
          <motion.section
            key="step3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-14"
          >
            <StepLabel n={3} title="자동 분석 결과" />
            <AiSummary
              analysis={record.analysis}
              isVisible={record.summaryGenerated}
              isAnalyzing={isAnalyzing}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Step 4: 하루 마무리 ──────────────────────────────────────────── */}
      <AnimatePresence>
        {record.summaryGenerated && !isAnalyzing && (
          <motion.section
            key="step4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
            className="mb-14"
          >
            <StepLabel n={4} title="하루 마무리" />
            <p className="text-sm text-[#b5a396] font-serif mb-5 -mt-2">
              잠들기 전, 나에게 한 마디를 건네보세요.
            </p>
            <ClosingSection
              closing={record.closing}
              onChange={closing => setRecord({ ...record, closing })}
              onSuggest={handleSuggestClosing}
              hasSuggestion={!!record.analysis}
            />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
