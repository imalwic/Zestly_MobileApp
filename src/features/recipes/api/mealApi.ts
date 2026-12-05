import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  getSriLankanMealById,
  getSriLankanMealsByCategory,
  isSriLankanCategory,
  SRI_LANKAN_CATEGORIES,
} from '../data/sriLankanMeals';
import type { MealCategory, MealDetail, MealSummary } from '../types';

interface SriLankanRecipesPayload {
  categories: MealCategory[];
  meals: MealDetail[];
}

const RECIPES_API_URL = process.env.EXPO_PUBLIC_RECIPES_API_URL?.trim() ?? '';

export const mealApi = createApi({
  reducerPath: 'mealApi',
  baseQuery: fetchBaseQuery({ baseUrl: '' }),
  endpoints: (builder) => ({
    getCategories: builder.query<MealCategory[], void>({
      async queryFn(_arg, _api, _extraOptions, fetchWithBQ) {
        if (!RECIPES_API_URL) {
          return { data: SRI_LANKAN_CATEGORIES };
        }
        const result = await fetchWithBQ(RECIPES_API_URL);
        if (result.error) {
          return { error: result.error };
        }
        const payload = result.data as SriLankanRecipesPayload;
        return { data: payload.categories };
      },
    }),
    getMealsByCategory: builder.query<MealSummary[], string>({
      async queryFn(category, _api, _extraOptions, fetchWithBQ) {
        if (!RECIPES_API_URL) {
          if (!isSriLankanCategory(category)) {
            return { data: [] };
          }
          return { data: getSriLankanMealsByCategory(category) };
        }
        const result = await fetchWithBQ(RECIPES_API_URL);
        if (result.error) {
          return { error: result.error };
        }
        const payload = result.data as SriLankanRecipesPayload;
        return {
          data: payload.meals
            .filter((meal) => meal.category === category)
            .map((meal) => ({
              id: meal.id,
              name: meal.name,
              thumbnail: meal.thumbnail,
              category: meal.category,
            })),
        };
      },
    }),
    getMealById: builder.query<MealDetail | null, string>({
      async queryFn(id, _api, _extraOptions, fetchWithBQ) {
        if (!RECIPES_API_URL) {
          return { data: getSriLankanMealById(id) };
        }
        const result = await fetchWithBQ(RECIPES_API_URL);
        if (result.error) {
          return { error: result.error };
        }
        const payload = result.data as SriLankanRecipesPayload;
        return { data: payload.meals.find((meal) => meal.id === id) ?? null };
      },
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useGetMealByIdQuery,
} = mealApi;
