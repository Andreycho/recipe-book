import { useQuery } from '@tanstack/react-query';
import { mealdb, type MealDbMeal, type MealsResponse } from '../api/mealdb';
import { getMeals, mapMeal } from '../utils/mapMeal';
import type { Recipe } from '../types/recipe';

async function fetchRecipe(id: string): Promise<Recipe | null> {
  const { data } = await mealdb.get<MealsResponse<MealDbMeal>>('/lookup.php', {
    params: { i: id },
  });
  const meal = getMeals(data)[0];
  return meal ? mapMeal(meal) : null;
}

export function useRecipe(id: string | undefined) {
  return useQuery({
    queryKey: ['recipe', id],
    queryFn: () => fetchRecipe(id!),
    enabled: !!id,
  });
}
