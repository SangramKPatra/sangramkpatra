import { motion } from "framer-motion";
import { content } from "../content/schema";

interface YearNavProps {
  activeYear: string;
  onYearClick: (year: string) => void;
}

const years = [...new Set(content.timeline.map((entry) => entry.year))].sort((a, b) => parseInt(b) - parseInt(a));

export default function YearNav({ activeYear, onYearClick }: YearNavProps) {
  return (
    <nav className="flex gap-4 overflow-x-auto pb-4 -mb-4 scrollbar-hide" role="navigation" aria-label="Experience years">
      <div className="flex gap-4 min-w-max">
        {years.map((year) => (
          <motion.button
            key={year}
            onClick={() => onYearClick(year)}
            className="relative px-4 py-2 font-display font-medium text-sm text-paper-dim hover:text-signal transition-colors whitespace-nowrap flex-shrink-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-current={activeYear === year ? "true" : "false"}
          >
            {year}
            <motion.span
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal"
              animate={{
                scaleX: activeYear === year ? 1 : 0,
                opacity: activeYear === year ? 1 : 0,
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </motion.button>
        ))}
      </div>
    </nav>
  );
}
