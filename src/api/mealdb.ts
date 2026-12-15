import axios from 'axios';

export const mealdb = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
  timeout: 10000,
});

export interface MealDbMeal {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strMealThumb: string;
  strYoutube: string | null;
  [key: `strIngredient${number}`]: string | null;
  [key: `strMeasure${number}`]: string | null;
}

export interface MealDbMealShort {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface MealDbCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface MealDbArea {
  strArea: string;
}

export interface MealsResponse<T> {
  meals: T[] | null;
}

export interface CategoriesResponse {
  categories: MealDbCategory[];
}
