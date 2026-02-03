import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { HeroInputCard } from "./HeroInputCard";
import { DailySummaryPanel } from "./DailySummaryPanel";
import { TodaysLog } from "./TodaysLog";
import { NutritionDetailModal } from "./NutritionDetailModal";
import { FoodEntry, NutritionData, MacroTargets } from "@/types/nutrition";

const DEFAULT_TARGETS: MacroTargets = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 65,
};

export function NutriSnapApp() {
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<FoodEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targets] = useState<MacroTargets>(DEFAULT_TARGETS);

  const handleAnalyze = useCallback(
    (foodName: string, portion: number, nutrition: NutritionData) => {
      const newEntry: FoodEntry = {
        id: crypto.randomUUID(),
        foodName,
        portion,
        nutrition,
        timestamp: new Date(),
      };
      setEntries((prev) => [newEntry, ...prev]);
    },
    []
  );

  const handleDeleteEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const handleEntryTap = useCallback((entry: FoodEntry) => {
    setSelectedEntry(entry);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEntry(null), 200);
  }, []);

  const totals = useMemo<NutritionData>(() => {
    return entries.reduce(
      (acc, entry) => ({
        calories: acc.calories + entry.nutrition.calories,
        protein: acc.protein + entry.nutrition.protein,
        carbs: acc.carbs + entry.nutrition.carbs,
        fat: acc.fat + entry.nutrition.fat,
        fiber: (acc.fiber || 0) + (entry.nutrition.fiber || 0),
        sugar: (acc.sugar || 0) + (entry.nutrition.sugar || 0),
        sodium: (acc.sodium || 0) + (entry.nutrition.sodium || 0),
        cholesterol: (acc.cholesterol || 0) + (entry.nutrition.cholesterol || 0),
      }),
      {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
        sugar: 0,
        sodium: 0,
        cholesterol: 0,
      }
    );
  }, [entries]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 lg:mb-12"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#7A9B76] flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#3d4a3b]">
                NutriSnap
              </h1>
              <p className="text-sm text-muted-foreground">
                AI-Powered Food Tracker
              </p>
            </div>
          </div>
        </motion.header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column - Input Card (60%) */}
          <div className="lg:col-span-7">
            <HeroInputCard onAnalyze={handleAnalyze} />
          </div>

          {/* Right Column - Summary Panel (40%) */}
          <div className="lg:col-span-5">
            <DailySummaryPanel
              totals={totals}
              targets={targets}
              entryCount={entries.length}
            />
          </div>

          {/* Full Width - Today's Log */}
          <div className="lg:col-span-12 mt-4 lg:mt-8">
            <TodaysLog
              entries={entries}
              onEntryTap={handleEntryTap}
              onDeleteEntry={handleDeleteEntry}
            />
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center text-sm text-muted-foreground"
        >
          <p>
            Powered by AI • Nutritional values are estimates for reference only
          </p>
        </motion.footer>
      </div>

      {/* Nutrition Detail Modal */}
      <NutritionDetailModal
        entry={selectedEntry}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
