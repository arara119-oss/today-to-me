import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useDailyRecord, useSaveRecord } from "@/hooks/use-reflection";
import { TimeBlocks } from "@/components/time-blocks";
import { JournalSection } from "@/components/journal-section";
import { AiSummary } from "@/components/ai-summary";
import { ClosingSection } from "@/components/closing-section";
import { MoodSelector } from "@/components/mood-selector";
import { storage } from "@/lib/storage";
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Fixed date for the sake of the mockup to show seeded data
const TODAY = "2026-03-17"; 

export default function TodayPage() {
  const { data: initialRecord, isLoading } = useDailyRecord(TODAY);
  const saveMutation = useSaveRecord();
  
  const [record, setRecord] = useState(initialRecord);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  useEffect(() => {
    storage.seedSampleData();
  }, []);

  useEffect(() => {
    if (initialRecord && !record) {
      setRecord(initialRecord);
    }
  }, [initialRecord, record]);

  const handleSave = () => {
    if (!record) return;
    setSaveStatus("saving");
    saveMutation.mutate(record, {
      onSuccess: () => {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      }
    });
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
          onClick={handleSave}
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
        <label className="block text-sm font-medium text-muted-foreground mb-3">오늘의 중요 일정 메모</label>
        <textarea
          value={record.memo}
          onChange={e => setRecord({ ...record, memo: e.target.value })}
          placeholder="가장 중요한 일정을 적어두세요..."
          className="w-full min-h-[80px] p-4 text-lg font-serif rounded-2xl bg-muted/30 border-none focus:bg-card focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-12">
          <TimeBlocks 
            blocks={record.timeBlocks} 
            onChange={blocks => setRecord({ ...record, timeBlocks: blocks })} 
          />
          <MoodSelector 
            selected={record.mood} 
            onSelect={mood => setRecord({ ...record, mood })} 
          />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7">
          <JournalSection 
            journal={record.journal} 
            onChange={journal => setRecord({ ...record, journal })} 
          />
          
          <AiSummary 
            journal={record.journal}
            isGenerated={record.summaryGenerated}
            onGenerate={() => setRecord({ ...record, summaryGenerated: true })}
          />

          <ClosingSection 
            closing={record.closing}
            onChange={closing => setRecord({ ...record, closing })}
          />
        </div>
      </div>
    </div>
  );
}
