import { useState, useEffect } from "react";
import { Link } from "wouter";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Search, Loader2, Calendar as CalendarIcon } from "lucide-react";
import { storage, type DailyRecord } from "@/lib/storage";
import { STICKERS } from "@/components/sticker-selector";
import { motion } from "framer-motion";

function getStickerEmoji(id: string | null): string {
  if (!id) return "";
  return STICKERS.find(s => s.id === id)?.emoji ?? "";
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<DailyRecord[]>([]);

  // Simple debounce
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setIsSearching(false);
        return;
      }

      const allRecords = await storage.getAllRecords();
      const lowerQuery = debouncedQuery.toLowerCase();
      
      const filtered = allRecords.filter(record => {
        const inDiary = record.freeDiary?.toLowerCase().includes(lowerQuery);
        const inClosing = Object.values(record.closing).some(val => val.toLowerCase().includes(lowerQuery));
        return inDiary || inClosing;
      });

      setResults(filtered);
      setIsSearching(false);
    };

    fetchResults();
  }, [debouncedQuery]);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 pb-6 border-b">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
          기록 검색
        </h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="검색어를 입력하세요..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border/50 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {isSearching && (
            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 animate-spin text-muted-foreground" />
          )}
        </div>
      </header>

      <div className="space-y-6">
        {!debouncedQuery.trim() ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Search className="w-12 h-12 mb-4 opacity-20" />
            <p>과거의 기록을 검색해보세요</p>
          </div>
        ) : results.length === 0 && !isSearching ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p>일치하는 기록이 없습니다</p>
          </div>
        ) : (
          results.map((record, index) => {
            const dateObj = new Date(record.date);
            const stickerEmoji = getStickerEmoji(record.sticker);
            
            // Find matched closing if it exists
            const matchedClosing = Object.values(record.closing).find(val => val.toLowerCase().includes(debouncedQuery.toLowerCase()));

            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={record.date}
              >
                <Link href="/">
                  <div className="block p-6 bg-card rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3 text-muted-foreground group-hover:text-primary transition-colors">
                      <CalendarIcon className="w-4 h-4" />
                      <span className="font-medium text-sm">{format(dateObj, 'yyyy년 M월 d일', { locale: ko })}</span>
                      {stickerEmoji && record.sticker && (
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-muted/50 text-xs">
                          <span>{stickerEmoji}</span>
                          <span className="text-foreground/80">{record.sticker}</span>
                        </div>
                      )}
                    </div>
                    
                    {record.freeDiary && (
                      <p className="text-foreground/90 font-serif leading-relaxed line-clamp-2 mb-3">
                        {record.freeDiary}
                      </p>
                    )}
                    
                    {matchedClosing && (
                      <div className="text-sm bg-muted/30 p-3 rounded-xl border-l-2 border-primary/40 text-foreground/80">
                        {matchedClosing}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}