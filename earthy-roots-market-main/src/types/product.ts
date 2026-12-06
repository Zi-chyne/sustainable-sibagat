export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "seeds" | "plants" | "fertilizers" | "tools" | "organic";
  inStock: boolean;
  rating?: number;
  reviews?: number;
}
