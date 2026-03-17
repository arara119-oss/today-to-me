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
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const TODAY = "2026-03-17"; 

export default function TodayPage() {
  const { data: initialRecord, isLoading } = useDailyRecord(TODAY);
  const saveMutation = useSaveRecord();
  
  const [record, setRecord] = useState(initialRecord);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    storage.seedSampleData();
  }, []);

  useEffect(() => {
    if (initialRecord && !record) {
      setRecord(initialRecord);
    }
  }, [initialRecord, record]);

  // Auto-save logic
  useEffect(() => {
    if (!record || !initialRecord) return;
    
    // Only auto-save if something changed
    if (JSON.stringify(record) !== JSON.stringify(initialRecord)) {
      if (timerRef.current) clearTimeout(timerRef.current);
      
      timerRef.current = setTimeout(() => {
        handleSave(record);
      }, 2000);
    }
    
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [record, initialRecord]);

  const handleSave = (recordToSave = record) => {
    if (!recordToSave) return;
    setSaveStatus("saving");
    saveMutation.mutate(recordToSave, {
      onSuccess: () => {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      }
    });
  };

  const handleAnalyze = () => {
    if (!record?.freeDiary) return;
    
    const analysis = analyzeDiary(record.freeDiary);
    setRecord(prev => prev ? { 
      ...prev, 
      analysis, 
      summaryGenerated: true 
    } : prev);
  };

  const handleSuggestClosing = () => {
    if (!record?.analysis) return;
    
    const suggested = suggestClosing(record.analysis, record.closing);
    setRecord(prev => prev ? {
      ...prev,
      closing: suggested
    } : prev);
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
          <p className="text-muted-foreground mb-1">{format(dateObj, 'yyyy년 M월', { locale: ko })}</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
            {format(dateObj, 'd일 EEEE', { locale: ko })}
          </h1>
        </div>
        <button 
          onClick={() => handleSave(record)}
          disabled={saveStatus === "saving"}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all w-fit",
            saveStatus === "saved" 
              ? "bg-green-100 text-green-700" 
              : "bg-primary text-primary-foreground hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          )}
        >
          {saveStatus === "saving" ? <Loader2 className="w-4 h-4 animate-spin" /> : 
           saveStatus === "saved" ? <CheckCircle2 className="w-4 h-4" /> : 
           <Save className="w-4 h-4" />}
          {saveStatus === "saving" ? "저장 중..." : saveStatus === "saved" ? "저장됨" : "기록 저장하기"}
        </button>
      </header>

      {/* Main Memo */}
      <div className="mb-12">
        <label className="block text-sm font-medium text-muted-foreground mb-3">오늘 일정 간단 메모</label>
        <textarea
          value={record.memo}
          onChange={e => setRecord({ ...record, memo: e.target.value })}
          placeholder="가장 중요한 일정을 적어두세요..."
          className="w-full min-h-[80px] p-4 text-lg font-serif rounded-2xl bg-muted/30 border-none focus:bg-card focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-16">
        <JournalSection 
          freeDiary={record.freeDiary || ""}
          journal={record.journal} 
          onChange={freeDiary => setRecord({ ...record, freeDiary })} 
          onJournalChange={journal => setRecord({ ...record, journal })}
          onAnalyze={handleAnalyze}
        />
        
        <AiSummary 
          analysis={record.analysis}
          isVisible={record.summaryGenerated}
        />

        <StickerSelector 
          selected={record.sticker} 
          onSelect={sticker => setRecord({ ...record, sticker })} 
        />

        <ClosingSection 
          closing={record.closing}
          onChange={closing => setRecord({ ...record, closing })}
          onSuggest={handleSuggestClosing}
          hasSuggestion={!!record.analysis}
        />

        <div className="pt-16 border-t mt-16">
          <div className="mb-6">
            <h3 className="font-serif text-xl font-semibold mb-2">시간 기록 (선택)</h3>
            <p className="text-muted-foreground text-sm">오늘 하루를 어떻게 보냈는지 시간대별로 기록해보세요.</p>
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