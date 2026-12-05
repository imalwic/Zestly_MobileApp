import { useMemo, useState } from 'react';
import { useGetCategoriesQuery, useGetMealsByCategoryQuery } from '../api/mealApi';

export function useMealsByCategory() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Rice & Curry');

  const categoriesQuery = useGetCategoriesQuery();
  const categories = useMemo(() => categoriesQuery.data ?? [], [categoriesQuery.data]);

  const activeCategory = useMemo(() => {
    if (categories.length > 0 && !categories.some((c) => c.name === selectedCategory)) {
      return categories[0].name;
    }
    return selectedCategory;
  }, [categories, selectedCategory]);

  const mealsQuery = useGetMealsByCategoryQuery(activeCategory, {
    skip: !activeCategory,
  });

  const isLoading = categoriesQuery.isLoading || mealsQuery.isLoading || mealsQuery.isFetching;
  const isError = categoriesQuery.isError || mealsQuery.isError;

  const refetch = () => {
    if (categoriesQuery.isError) {
      categoriesQuery.refetch();
    }
    mealsQuery.refetch();
  };

  return {
    categories,
    selectedCategory: activeCategory,
    setSelectedCategory,
    meals: mealsQuery.data ?? [],
    isLoading,
    isError,
    refetch,
  };
}
