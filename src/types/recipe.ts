export interface Ingredient {
  name: string;
  measure: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: string;
  area: string;
  image: string;
  instructions: string;
  youtube?: string;
  ingredients: Ingredient[];
}

export interface RecipeSummary {
  id: string;
  title: string;
  image: string;
  category?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}
