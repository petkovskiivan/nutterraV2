export interface Product {
  id: number;
  name: string;
  type: string;
  price: number;
  size: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  nutritionPer100g: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
    fiber: number;
  };
  inStock: boolean;
  category: string;
  image: string;
}

export interface FilterState {
  search: string;
  nutType: string[];
  category: string[];
  priceRange: { min: number; max: number };
  inStock: boolean | null;
}

export interface ContactSubmission {
  id?: number;
  name: string;
  email: string;
  message: string;
  date: string;
}