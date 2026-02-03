export interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  cholesterol?: number;
  vitaminA?: number;
  vitaminC?: number;
  calcium?: number;
  iron?: number;
}

export interface FoodEntry {
  id: string;
  foodName: string;
  portion: number;
  nutrition: NutritionData;
  timestamp: Date;
}

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DaySummary {
  date: Date;
  entries: FoodEntry[];
  totals: NutritionData;
}
