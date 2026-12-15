import type {
  MealDbCategory,
  MealDbMeal,
  MealDbMealShort,
  MealsResponse,
} from '../api/mealdb';
import type { Category, Ingredient, Recipe, RecipeSummary } from '../types/recipe';

export function getMeals<T>(response: MealsResponse<T>): T[] {
  return response.meals ?? [];
}

function getIngredients(meal: MealDbMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() ?? '';

    if (name) {
      ingredients.push({ name, measure });
    }
  }

  return ingredients;
}

export function mapMeal(meal: MealDbMeal): Recipe {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    category: meal.strCategory ?? '',
    area: meal.strArea ?? '',
    image: meal.strMealThumb,
    instructions: meal.strInstructions ?? '',
    youtube: meal.strYoutube || undefined,
    ingredients: getIngredients(meal),
  };
}

export function mapMealSummary(meal: MealDbMealShort, category?: string): RecipeSummary {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category,
  };
}

export function mapCategory(category: MealDbCategory): Category {
  return {
    id: category.idCategory,
    name: category.strCategory,
    image: category.strCategoryThumb,
    description: category.strCategoryDescription,
  };
}
