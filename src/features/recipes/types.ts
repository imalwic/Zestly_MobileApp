export interface MealCategory {
  id: string;
  name: string;
  thumbnail: string;
}

export interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
}

export interface MealIngredient {
  name: string;
  measure: string;
}

export interface MealDetail extends MealSummary {
  area: string;
  instructions: string;
  ingredients: MealIngredient[];
}

export interface RawCategoryItem {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
}

export interface RawCategoryResponse {
  categories: RawCategoryItem[] | null;
}

export interface RawMealFilterItem {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface RawMealFilterResponse {
  meals: RawMealFilterItem[] | null;
}

export type RawMealDetailItem = Record<string, string | null | undefined>;

export interface RawMealLookupResponse {
  meals: RawMealDetailItem[] | null;
}
