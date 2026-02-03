import { motion } from "framer-motion";
import { MacroTargets, NutritionData } from "@/types/nutrition";

interface DailySummaryPanelProps {
  totals: NutritionData;
  targets: MacroTargets;
  entryCount: number;
}

interface ProgressRingProps {
  value: number;
  max: number;
  color: string;
  label: string;
  unit?: string;
  size?: number;
}

function ProgressRing({
  value,
  max,
  color,
  label,
  unit = "g",
  size = 80,
}: ProgressRingProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e8e6e3"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle with gradient */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              filter: `drop-shadow(0 0 6px ${color}40)`,
            }}
          />
        </svg>
        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-data text-lg font-medium text-[#3d4a3b]">
            {Math.round(value)}
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span className="text-xs text-muted-foreground font-data">
        / {max}
        {unit}
      </span>
    </div>
  );
}

export function DailySummaryPanel({
  totals,
  targets,
  entryCount,
}: DailySummaryPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="rounded-3xl p-6 bg-[#FAF8F5] soft-shadow"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-[#3d4a3b]">
          Today's Summary
        </h3>
        <span className="px-3 py-1 text-xs font-semibold bg-[#7A9B76]/10 text-[#7A9B76] rounded-full">
          {entryCount} {entryCount === 1 ? "entry" : "entries"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <ProgressRing
          value={totals.calories}
          max={targets.calories}
          color="#7A9B76"
          label="Calories"
          unit="kcal"
          size={90}
        />
        <ProgressRing
          value={totals.protein}
          max={targets.protein}
          color="#5B9BD5"
          label="Protein"
          size={90}
        />
        <ProgressRing
          value={totals.carbs}
          max={targets.carbs}
          color="#E07A5F"
          label="Carbs"
          size={90}
        />
        <ProgressRing
          value={totals.fat}
          max={targets.fat}
          color="#A78BDA"
          label="Fat"
          size={90}
        />
      </div>

      <div className="mt-6 pt-4 border-t border-[#e8e6e3]">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Daily Progress</span>
          <span className="font-data font-medium text-[#3d4a3b]">
            {Math.round((totals.calories / targets.calories) * 100)}%
          </span>
        </div>
        <div className="mt-2 h-2 bg-[#e8e6e3] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min((totals.calories / targets.calories) * 100, 100)}%`,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-[#7A9B76] to-[#9BB898] rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
