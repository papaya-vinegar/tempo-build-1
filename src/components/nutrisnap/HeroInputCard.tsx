import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NutritionData } from "@/types/nutrition";

interface HeroInputCardProps {
  onAnalyze: (foodName: string, portion: number, nutrition: NutritionData) => void;
}

// Simulated AI nutrition analysis
const analyzeFood = async (foodName: string, portion: number): Promise<NutritionData> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 1000));
  
  // Mock nutrition data based on food name patterns
  const foodLower = foodName.toLowerCase();
  let baseNutrition: NutritionData;
  
  if (foodLower.includes("chicken") || foodLower.includes("turkey")) {
    baseNutrition = {
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
      fiber: 0,
      sugar: 0,
      sodium: 74,
      cholesterol: 85,
      vitaminA: 1,
      vitaminC: 0,
      calcium: 11,
      iron: 6,
    };
  } else if (foodLower.includes("rice")) {
    baseNutrition = {
      calories: 130,
      protein: 2.7,
      carbs: 28,
      fat: 0.3,
      fiber: 0.4,
      sugar: 0,
      sodium: 1,
      cholesterol: 0,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 10,
      iron: 2,
    };
  } else if (foodLower.includes("banana")) {
    baseNutrition = {
      calories: 89,
      protein: 1.1,
      carbs: 23,
      fat: 0.3,
      fiber: 2.6,
      sugar: 12,
      sodium: 1,
      cholesterol: 0,
      vitaminA: 1,
      vitaminC: 15,
      calcium: 1,
      iron: 2,
    };
  } else if (foodLower.includes("apple")) {
    baseNutrition = {
      calories: 52,
      protein: 0.3,
      carbs: 14,
      fat: 0.2,
      fiber: 2.4,
      sugar: 10,
      sodium: 1,
      cholesterol: 0,
      vitaminA: 1,
      vitaminC: 8,
      calcium: 1,
      iron: 1,
    };
  } else if (foodLower.includes("egg")) {
    baseNutrition = {
      calories: 155,
      protein: 13,
      carbs: 1.1,
      fat: 11,
      fiber: 0,
      sugar: 1.1,
      sodium: 124,
      cholesterol: 373,
      vitaminA: 10,
      vitaminC: 0,
      calcium: 5,
      iron: 10,
    };
  } else if (foodLower.includes("bread")) {
    baseNutrition = {
      calories: 265,
      protein: 9,
      carbs: 49,
      fat: 3.2,
      fiber: 2.7,
      sugar: 5,
      sodium: 491,
      cholesterol: 0,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 26,
      iron: 20,
    };
  } else if (foodLower.includes("salmon") || foodLower.includes("fish")) {
    baseNutrition = {
      calories: 208,
      protein: 20,
      carbs: 0,
      fat: 13,
      fiber: 0,
      sugar: 0,
      sodium: 59,
      cholesterol: 55,
      vitaminA: 1,
      vitaminC: 0,
      calcium: 1,
      iron: 5,
    };
  } else if (foodLower.includes("salad") || foodLower.includes("lettuce")) {
    baseNutrition = {
      calories: 15,
      protein: 1.4,
      carbs: 2.9,
      fat: 0.2,
      fiber: 1.3,
      sugar: 1.3,
      sodium: 28,
      cholesterol: 0,
      vitaminA: 148,
      vitaminC: 6,
      calcium: 4,
      iron: 5,
    };
  } else if (foodLower.includes("pasta") || foodLower.includes("spaghetti")) {
    baseNutrition = {
      calories: 131,
      protein: 5,
      carbs: 25,
      fat: 1.1,
      fiber: 1.8,
      sugar: 0.6,
      sodium: 1,
      cholesterol: 0,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 1,
      iron: 7,
    };
  } else if (foodLower.includes("milk") || foodLower.includes("yogurt")) {
    baseNutrition = {
      calories: 61,
      protein: 3.5,
      carbs: 4.8,
      fat: 3.3,
      fiber: 0,
      sugar: 5,
      sodium: 40,
      cholesterol: 10,
      vitaminA: 5,
      vitaminC: 0,
      calcium: 12,
      iron: 0,
    };
  } else {
    // Default fallback
    baseNutrition = {
      calories: 100,
      protein: 5,
      carbs: 15,
      fat: 3,
      fiber: 2,
      sugar: 3,
      sodium: 50,
      cholesterol: 10,
      vitaminA: 2,
      vitaminC: 5,
      calcium: 2,
      iron: 3,
    };
  }
  
  // Scale nutrition based on portion (base is per 100g)
  const scale = portion / 100;
  return {
    calories: Math.round(baseNutrition.calories * scale),
    protein: Math.round(baseNutrition.protein * scale * 10) / 10,
    carbs: Math.round(baseNutrition.carbs * scale * 10) / 10,
    fat: Math.round(baseNutrition.fat * scale * 10) / 10,
    fiber: Math.round((baseNutrition.fiber || 0) * scale * 10) / 10,
    sugar: Math.round((baseNutrition.sugar || 0) * scale * 10) / 10,
    sodium: Math.round((baseNutrition.sodium || 0) * scale),
    cholesterol: Math.round((baseNutrition.cholesterol || 0) * scale),
    vitaminA: Math.round((baseNutrition.vitaminA || 0) * scale),
    vitaminC: Math.round((baseNutrition.vitaminC || 0) * scale),
    calcium: Math.round((baseNutrition.calcium || 0) * scale),
    iron: Math.round((baseNutrition.iron || 0) * scale),
  };
};

export function HeroInputCard({ onAnalyze }: HeroInputCardProps) {
  const [foodName, setFoodName] = useState("");
  const [portion, setPortion] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!foodName.trim() || !portion.trim()) {
      setError("Please fill in both fields");
      return;
    }

    const portionNum = parseFloat(portion);
    if (isNaN(portionNum) || portionNum <= 0) {
      setError("Please enter a valid portion size");
      return;
    }

    setError(null);
    setIsAnalyzing(true);

    try {
      const nutrition = await analyzeFood(foodName, portionNum);
      onAnalyze(foodName, portionNum, nutrition);
      setFoodName("");
      setPortion("");
    } catch {
      setError("Failed to analyze food. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="relative"
    >
      <div
        className={`
          rounded-3xl p-8 bg-[#FAF8F5] soft-shadow
          transition-all duration-300
          ${isAnalyzing ? "overflow-hidden" : ""}
        `}
      >
        {/* Shimmer overlay during analysis */}
        <AnimatePresence>
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 shimmer rounded-3xl pointer-events-none"
            />
          )}
        </AnimatePresence>

        <h2 className="font-display text-3xl font-extrabold text-[#3d4a3b] mb-6">
          What did you eat?
        </h2>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground tracking-wide uppercase">
              Food Name
            </label>
            <Input
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              placeholder="e.g., Grilled Chicken Breast"
              disabled={isAnalyzing}
              className="h-12 text-base bg-white/60 border-[#d4d2cf] rounded-xl focus:border-[#7A9B76] focus:ring-[#7A9B76]/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-muted-foreground tracking-wide uppercase">
              Portion (grams)
            </label>
            <Input
              type="number"
              value={portion}
              onChange={(e) => setPortion(e.target.value)}
              placeholder="e.g., 150"
              disabled={isAnalyzing}
              className="h-12 text-base font-data bg-white/60 border-[#d4d2cf] rounded-xl focus:border-[#7A9B76] focus:ring-[#7A9B76]/20 transition-all"
            />
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-sm text-[#E07A5F] font-medium"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.div
            whileHover={{ scale: isAnalyzing ? 1 : 1.01 }}
            whileTap={{ scale: isAnalyzing ? 1 : 0.98 }}
          >
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className={`
                w-full h-14 text-lg font-semibold rounded-xl
                transition-all duration-300
                ${
                  isAnalyzing
                    ? "bg-[#9BB898]"
                    : "bg-[#7A9B76] hover:bg-[#6a8a66]"
                }
              `}
            >
              <AnimatePresence mode="wait">
                {isAnalyzing ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Crunching the numbers...</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="analyze"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Analyze</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
