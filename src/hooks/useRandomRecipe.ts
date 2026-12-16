import { useQuery } from '@tanstack/react-query';
import { mealdb, type MealDbMeal, type MealsResponse } from '../api/mealdb';
import { getMeals, mapMeal } from '../utils/mapMeal';
import type { Recipe } from '../types/recipe';

async function fetchRandomRecipe(): Promise<Recipe | null> {
  const { data } = await mealdb.get<MealsResponse<MealDbMeal>>('/random.php');
  const meal = getMeals(data)[0];
  return meal ? mapMeal(meal) : null;
}

export function useRandomRecipe() {
  return useQuery({
    queryKey: ['recipes', 'random'],
    queryFn: fetchRandomRecipe,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
}
