import { useState } from "react";
import { Plus, X } from "lucide-react";
import { type TimeBlock } from "@/lib/storage";

export function TimeBlocks({ blocks, onChange }: { blocks: TimeBlock[], onChange: (blocks: TimeBlock[]) => void }) {
  const [isAdding, setIsAdding] = useState(false);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [label, setLabel] = useState("");

  const handleAdd = () => {
    if (!start || !end || !label) return;
    const newBlock: TimeBlock = {
      id: Math.random().toString(36).substring(7),
      start,
      end,
      label,
      color: "bg-secondary/50 text-secondary-foreground" // Default color
    };
    onChange([...blocks, newBlock].sort((a, b) => a.start.localeCompare(b.start)));
    setStart("");
    setEnd("");
    setLabel("");
    setIsAdding(false);
  };

  const removeBlock = (id: string) => {
    onChange(blocks.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-medium">오늘 하루 한눈에</h3>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {isAdding && (
        <div className="flex flex-col sm:flex-row gap-3 bg-muted/50 p-4 rounded-xl border border-border/50 animate-in fade-in slide-in-from-top-2">
          <input 
            type="time" 
            value={start} 
            onChange={e => setStart(e.target.value)}
            className="px-3 py-2 rounded-lg bg-background border text-sm"
          />
          <span className="text-muted-foreground self-center hidden sm:inline">-</span>
          <input 
            type="time" 
            value={end} 
            onChange={e => setEnd(e.target.value)}
            className="px-3 py-2 rounded-lg bg-background border text-sm"
          />
          <input 
            type="text" 
            placeholder="어떤 일을 하셨나요?" 
            value={label}
            onChange={e => setLabel(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-background border text-sm"
          />
          <button 
            onClick={handleAdd}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90"
          >
            추가
          </button>
        </div>
      )}

      <div className="space-y-3 relative before:absolute before:inset-0 before:ml-[3.5rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {blocks.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground text-center py-6">아직 기록된 일정이 없습니다.</p>
        )}
        {blocks.map((block) => (
          <div key={block.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-background border-4 border-card shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow group-hover:border-primary/20 flex justify-between items-center">
              <div>
                <div className="text-xs font-medium text-muted-foreground mb-1">{block.start} - {block.end}</div>
                <div className="text-sm font-medium">{block.label}</div>
              </div>
              <button 
                onClick={() => removeBlock(block.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
