import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MOODS = [
  { id: "peaceful", label: "평화로운", img: "mood-peaceful.png", color: "text-blue-600" },
  { id: "productive", label: "생산적인", img: "mood-productive.png", color: "text-amber-600" },
  { id: "emotional", label: "감성적인", img: "mood-emotional.png", color: "text-rose-600" },
  { id: "healing", label: "치유의", img: "mood-healing.png", color: "text-emerald-600" },
  { id: "tired", label: "지쳤지만 의미있는", img: "mood-tired.png", color: "text-indigo-600" },
  { id: "hopeful", label: "희망찬", img: "mood-hopeful.png", color: "text-orange-500" },
];

export function MoodSelector({ selected, onSelect }: { selected: string | null, onSelect: (id: string) => void }) {
  return (
    <div className="mt-12 mb-8">
      <h3 className="font-serif text-lg font-medium mb-4">오늘을 대표하는 이미지</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {MOODS.map((mood) => {
          const isSelected = selected === mood.id;
          return (
            <button
              key={mood.id}
              onClick={() => onSelect(mood.id)}
              className={cn(
                "relative group overflow-hidden rounded-2xl aspect-square border-2 transition-all duration-300 text-left",
                isSelected ? "border-primary shadow-md scale-[0.98]" : "border-transparent hover:border-border hover:shadow-sm"
              )}
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/${mood.img}`} 
                alt={mood.label}
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <span className="font-medium text-sm drop-shadow-md">{mood.label}</span>
              </div>
              
              {isSelected && (
                <motion.div 
                  layoutId="outline"
                  className="absolute inset-0 border-4 border-white/20 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
