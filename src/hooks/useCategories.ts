import { useQuery } from '@tanstack/react-query';
import { mealdb, type CategoriesResponse } from '../api/mealdb';
import { mapCategory } from '../utils/mapMeal';
import type { Category } from '../types/recipe';

async function fetchCategories(): Promise<Category[]> {
  const { data } = await mealdb.get<CategoriesResponse>('/categories.php');
  return data.categories.map(mapCategory);
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: Infinity,
  });
}
