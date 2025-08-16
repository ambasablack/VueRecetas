// src/interfaces/recipe.ts

export interface Recipe {
  id?: string;
  name: string;
  category: string;
  description: string;
  image: string;
  youtubeUrl: string;
  ingredients: Ingredient[];
  prep_time: number;
  time: number;
  temperature: number;
  servings: number;
  instructions: string;
  observations: string; 
}

export interface Ingredient {
  name: string;
  quantity: number | null;
  unit: string; // Unidades como 'gramos', 'ml', 'tazas', etc.
}

// Puedes agregar más interfaces si lo necesitas
