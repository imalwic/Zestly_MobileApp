import type {
  MealCategory,
  MealDetail,
  MealIngredient,
  MealSummary,
  RawCategoryResponse,
  RawMealDetailItem,
  RawMealFilterResponse,
  RawMealLookupResponse,
} from './types';

export function mapCategories(response: RawCategoryResponse): MealCategory[] {
  if (!response.categories) return [];
  return response.categories.map((cat) => ({
    id: cat.idCategory,
    name: cat.strCategory,
    thumbnail: cat.strCategoryThumb,
  }));
}

export function mapMealsByCategory(
  response: RawMealFilterResponse,
  category: string,
): MealSummary[] {
  if (!response.meals) return [];
  return response.meals.map((meal) => ({
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb,
    category,
  }));
}

export function extractIngredients(raw: RawMealDetailItem): MealIngredient[] {
  const ingredients: MealIngredient[] = [];
  for (let i = 1; i <= 20; i += 1) {
    const rawName = raw[`strIngredient${i}`];
    const rawMeasure = raw[`strMeasure${i}`];
    const name = typeof rawName === 'string' ? rawName.trim() : '';
    const measure = typeof rawMeasure === 'string' ? rawMeasure.trim() : '';
    if (name.length > 0) {
      ingredients.push({ name, measure });
    }
  }
  return ingredients;
}

export function mapMealDetail(response: RawMealLookupResponse): MealDetail | null {
  const raw = response.meals?.[0];
  if (!raw) return null;

  const id = typeof raw.idMeal === 'string' ? raw.idMeal : '';
  const name = typeof raw.strMeal === 'string' ? raw.strMeal : '';
  const thumbnail = typeof raw.strMealThumb === 'string' ? raw.strMealThumb : '';
  if (!id || !name) return null;

  return {
    id,
    name,
    thumbnail,
    category: typeof raw.strCategory === 'string' ? raw.strCategory : undefined,
    area: typeof raw.strArea === 'string' ? raw.strArea : 'International',
    instructions: typeof raw.strInstructions === 'string' ? raw.strInstructions.trim() : '',
    ingredients: extractIngredients(raw),
  };
}
