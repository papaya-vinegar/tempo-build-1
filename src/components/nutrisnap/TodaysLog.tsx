import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { FoodEntry } from "@/types/nutrition";

interface FoodEntryCardProps {
  entry: FoodEntry;
  index: number;
  onTap: (entry: FoodEntry) => void;
  onDelete: (id: string) => void;
}

function NutritionBadge({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div
      className="px-3 py-1.5 rounded-lg flex flex-col items-center"
      style={{ backgroundColor: color }}
    >
      <span className="font-data text-sm font-medium text-[#3d4a3b]">
        {Math.round(value)}
      </span>
      <span className="text-[10px] font-semibold text-[#3d4a3b]/70 uppercase">
        {label}
      </span>
    </div>
  );
}

export function FoodEntryCard({
  entry,
  index,
  onTap,
  onDelete,
}: FoodEntryCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: -100 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      whileHover={{ y: -4, boxShadow: "12px 12px 20px #d4d2cf, -12px -12px 20px #ffffff" }}
      onClick={() => onTap(entry)}
      className="rounded-2xl p-5 bg-[#FAF8F5] soft-shadow-sm cursor-pointer transition-all duration-200 group relative"
    >
      {/* Delete button on hover */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ scale: 1.1 }}
        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#E07A5F]/10 text-[#E07A5F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(entry.id);
        }}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </motion.button>

      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-lg text-[#3d4a3b] capitalize">
            {entry.foodName}
          </h4>
          <p className="text-sm text-muted-foreground font-data">
            {entry.portion}g • {format(new Date(entry.timestamp), "h:mm a")}
          </p>
        </div>
        <div className="text-right">
          <span className="font-data text-2xl font-bold text-[#7A9B76]">
            {entry.nutrition.calories}
          </span>
          <span className="text-xs text-muted-foreground block">kcal</span>
        </div>
      </div>

      <div className="flex gap-2">
        <NutritionBadge
          value={entry.nutrition.protein}
          label="Protein"
          color="#B8D4E3"
        />
        <NutritionBadge
          value={entry.nutrition.carbs}
          label="Carbs"
          color="#F5D5C8"
        />
        <NutritionBadge
          value={entry.nutrition.fat}
          label="Fat"
          color="#D4C5E8"
        />
      </div>
    </motion.div>
  );
}

interface TodaysLogProps {
  entries: FoodEntry[];
  onEntryTap: (entry: FoodEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export function TodaysLog({
  entries,
  onEntryTap,
  onDeleteEntry,
}: TodaysLogProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-2xl font-bold text-[#3d4a3b]">
          Today's Log
        </h3>
        <span className="text-sm text-muted-foreground">
          {format(new Date(), "EEEE, MMMM d")}
        </span>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {entries.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 rounded-2xl bg-[#FAF8F5]/50 border-2 border-dashed border-[#d4d2cf]"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#7A9B76]/10 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-[#7A9B76]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
              <p className="text-lg font-medium text-[#3d4a3b]">
                No food logged yet
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add your first meal to start tracking
              </p>
            </motion.div>
          ) : (
            entries.map((entry, index) => (
              <FoodEntryCard
                key={entry.id}
                entry={entry}
                index={index}
                onTap={onEntryTap}
                onDelete={onDeleteEntry}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
