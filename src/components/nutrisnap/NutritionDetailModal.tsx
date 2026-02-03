import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FoodEntry } from "@/types/nutrition";

interface NutritionDetailModalProps {
  entry: FoodEntry | null;
  isOpen: boolean;
  onClose: () => void;
}

interface NutrientRowProps {
  label: string;
  value: number;
  unit: string;
  dailyValue?: number;
}

function NutrientRow({ label, value, unit, dailyValue }: NutrientRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#e8e6e3] last:border-0">
      <span className="text-[#3d4a3b] font-medium">{label}</span>
      <div className="text-right">
        <span className="font-data font-medium text-[#3d4a3b]">
          {value}
          {unit}
        </span>
        {dailyValue !== undefined && (
          <span className="text-xs text-muted-foreground ml-2">
            ({Math.round((value / dailyValue) * 100)}% DV)
          </span>
        )}
      </div>
    </div>
  );
}

export function NutritionDetailModal({
  entry,
  isOpen,
  onClose,
}: NutritionDetailModalProps) {
  if (!entry) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto bg-[#FAF8F5] rounded-3xl soft-shadow z-50 overflow-hidden max-h-[85vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-b from-[#7A9B76]/10 to-transparent">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#3d4a3b] capitalize">
                    {entry.foodName}
                  </h2>
                  <p className="text-sm text-muted-foreground font-data mt-1">
                    {entry.portion}g serving
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 rounded-full bg-[#3d4a3b]/10 text-[#3d4a3b] hover:bg-[#3d4a3b]/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Main macros */}
              <div className="mt-6 grid grid-cols-4 gap-3">
                <div className="text-center p-3 rounded-xl bg-[#7A9B76]/20">
                  <div className="font-data text-2xl font-bold text-[#7A9B76]">
                    {entry.nutrition.calories}
                  </div>
                  <div className="text-xs font-semibold text-[#3d4a3b]/70 uppercase mt-1">
                    Calories
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-[#B8D4E3]/40">
                  <div className="font-data text-2xl font-bold text-[#5B9BD5]">
                    {entry.nutrition.protein}g
                  </div>
                  <div className="text-xs font-semibold text-[#3d4a3b]/70 uppercase mt-1">
                    Protein
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-[#F5D5C8]/50">
                  <div className="font-data text-2xl font-bold text-[#E07A5F]">
                    {entry.nutrition.carbs}g
                  </div>
                  <div className="text-xs font-semibold text-[#3d4a3b]/70 uppercase mt-1">
                    Carbs
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-[#D4C5E8]/50">
                  <div className="font-data text-2xl font-bold text-[#8B6FC0]">
                    {entry.nutrition.fat}g
                  </div>
                  <div className="text-xs font-semibold text-[#3d4a3b]/70 uppercase mt-1">
                    Fat
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed nutrients */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Detailed Breakdown
              </h3>
              <div className="bg-white/50 rounded-2xl p-4">
                <NutrientRow
                  label="Fiber"
                  value={entry.nutrition.fiber || 0}
                  unit="g"
                  dailyValue={25}
                />
                <NutrientRow
                  label="Sugar"
                  value={entry.nutrition.sugar || 0}
                  unit="g"
                />
                <NutrientRow
                  label="Sodium"
                  value={entry.nutrition.sodium || 0}
                  unit="mg"
                  dailyValue={2300}
                />
                <NutrientRow
                  label="Cholesterol"
                  value={entry.nutrition.cholesterol || 0}
                  unit="mg"
                  dailyValue={300}
                />
              </div>

              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 mt-6">
                Vitamins & Minerals
              </h3>
              <div className="bg-white/50 rounded-2xl p-4">
                <NutrientRow
                  label="Vitamin A"
                  value={entry.nutrition.vitaminA || 0}
                  unit="%"
                />
                <NutrientRow
                  label="Vitamin C"
                  value={entry.nutrition.vitaminC || 0}
                  unit="%"
                />
                <NutrientRow
                  label="Calcium"
                  value={entry.nutrition.calcium || 0}
                  unit="%"
                />
                <NutrientRow
                  label="Iron"
                  value={entry.nutrition.iron || 0}
                  unit="%"
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
