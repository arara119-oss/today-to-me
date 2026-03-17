import { useEffect, useState, useRef } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useDailyRecord, useSaveRecord } from "@/hooks/use-reflection";
import { TimeBlocks } from "@/components/time-blocks";
import { JournalSection } from "@/components/journal-section";
import { AiSummary } from "@/components/ai-summary";
import { ClosingSection } from "@/components/closing-section";
import { StickerSelector } from "@/components/sticker-selector";
import { storage } from "@/lib/storage";
import { analyzeDiary, suggestClosing } from "@/lib/analyze";
import { Loader2, CheckCircle2, CloudOff } from "lucide-react";
import { cn } from "@/lib/utils";

const TODAY = "2026-03-17";
const MIN_DIARY_LENGTH = 20; // chars before auto-analysis kicks in
const ANALYZE_DEBOUNCE = 2500; // ms after last keystroke

export default function TodayPage() {
  const { data: initialRecord, isLoading } = useDailyRecord(TODAY);
  const saveMutation = useSaveRecord();

  const [record, setRecord] = useState(initialRecord);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const analyzeTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    storage.seedSampleData();
  }, []);

  useEffect(() => {
    if (initialRecord && !record) {
      setRecord(initialRecord);
    }
  }, [initialRecord, record]);

  // Auto-save: 2s after any change
  useEffect(() => {
    if (!record || !initialRecord) return;
    if (JSON.stringify(record) === JSON.stringify(initialRecord)) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => performSave(record), 2000);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [record]);

  // Auto-analyze: 2.5s after diary text changes, if long enough
  useEffect(() => {
    if (!record) return;
    const text = record.freeDiary ?? "";
    if (analyzeTimerRef.current) clearTimeout(analyzeTimerRef.current);
    if (text.trim().length < MIN_DIARY_LENGTH) return;

    analyzeTimerRef.current = setTimeout(() => {
      setIsAnalyzing(true);
      // Small artificial delay so the "분석 중" state is visible
      setTimeout(() => {
        const analysis = analyzeDiary(text);
        setRecord(prev => prev ? { ...prev, analysis, summaryGenerated: true } : prev);
        setIsAnalyzing(false);
      }, 700);
    }, ANALYZE_DEBOUNCE);

    return () => { if (analyzeTimerRef.current) clearTimeout(analyzeTimerRef.current); };
  }, [record?.freeDiary]);

  const performSave = (r = record) => {
    if (!r) return;
    setSaveStatus("saving");
    saveMutation.mutate(r, {
      onSuccess: () => {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      }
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
        <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
      </div>
    );
  }

  const dateObj = new Date(record.date);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b">
        <div>
          <p className="text-muted-foreground mb-1 text-sm tracking-wide">
            {format(dateObj, 'yyyy년 M월', { locale: ko })}
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
            {format(dateObj, 'd일 EEEE', { locale: ko })}
          </h1>
        </div>
        <button
          onClick={() => performSave(record)}
          disabled={saveStatus === "saving"}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all w-fit",
            saveStatus === "saved"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20"
          )}
        >
          {saveStatus === "saving" ? <Loader2 className="w-4 h-4 animate-spin" /> :
           saveStatus === "saved" ? <CheckCircle2 className="w-4 h-4" /> :
           <CloudOff className="w-4 h-4 opacity-50" />}
          {saveStatus === "saving" ? "저장 중..." : saveStatus === "saved" ? "저장됨" : "저장하기"}
        </button>
      </header>

      {/* Schedule memo */}
      <div className="mb-12">
        <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-widest">
          오늘 일정 메모
        </label>
        <textarea
          value={record.memo}
          onChange={e => setRecord({ ...record, memo: e.target.value })}
          placeholder="오늘 중요한 일정이나 할 일을 간단히 메모해두세요..."
          rows={2}
          className="w-full p-4 text-base font-serif rounded-2xl bg-muted/20 border-none focus:bg-card focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-12">
        {/* Free diary — the heart of the app */}
        <JournalSection
          freeDiary={record.freeDiary ?? ""}
          journal={record.journal}
          onChange={freeDiary => setRecord({ ...record, freeDiary })}
          onJournalChange={journal => setRecord({ ...record, journal })}
          isAnalyzing={isAnalyzing}
          hasAnalysis={record.summaryGenerated}
          onReanalyze={handleReanalyze}
        />

        {/* Analysis — appears automatically after writing */}
        <AiSummary
          analysis={record.analysis}
          isVisible={record.summaryGenerated}
          isAnalyzing={isAnalyzing}
        />

        {/* Sticker — pick after seeing the analysis */}
        {record.summaryGenerated && (
          <StickerSelector
            selected={record.sticker}
            onSelect={sticker => setRecord({ ...record, sticker })}
          />
        )}

        {/* Closing — guided by analysis */}
        {record.summaryGenerated && (
          <ClosingSection
            closing={record.closing}
            onChange={closing => setRecord({ ...record, closing })}
            onSuggest={handleSuggestClosing}
            hasSuggestion={!!record.analysis}
          />
        )}

        {/* Time blocks — optional, at the bottom */}
        <div className="pt-10 border-t border-dashed">
          <div className="mb-5">
            <h3 className="font-serif text-lg font-semibold mb-1">시간 기록</h3>
            <p className="text-muted-foreground text-sm">선택사항 — 오늘 하루를 시간대별로 돌아보고 싶다면 기록해보세요.</p>
          </div>
          <TimeBlocks
            blocks={record.timeBlocks}
            onChange={blocks => setRecord({ ...record, timeBlocks: blocks })}
          />
        </div>
      </div>
    </div>
  );
}
