import { Product } from "@/types/product";
import tomatoSeeds from "@/assets/product-tomato-seeds.jpg";
import basilPlant from "@/assets/product-basil-plant.jpg";
import fertilizer from "@/assets/product-fertilizer.jpg";
import tools from "@/assets/product-tools.jpg";
import seedVariety from "@/assets/product-seed-variety.jpg";
import succulents from "@/assets/product-succulents.jpg";
import camote from "@/assets/product-camote.jpg";
import kalabasa from "@/assets/product-kalabasa.jpg";
import okra from "@/assets/product-okra.jpg";
import repolyo from "@/assets/product-repolyo.jpg";
import talong from "@/assets/product-talong.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Tomato Seeds",
    description: "Perfect for beginners. Requires full sunlight, moderate watering, and yields juicy red tomatoes in just 70 days. Non-GMO and pesticide-free.",
    price: 4.99,
    image: tomatoSeeds,
    category: "seeds",
    inStock: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Fresh Basil Plant",
    description: "Aromatic Italian basil in a terracotta pot. Perfect for kitchen gardens. Thrives in warm conditions with regular watering.",
    price: 12.99,
    image: basilPlant,
    category: "plants",
    inStock: true,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: "3",
    name: "Organic Fertilizer",
    description: "100% natural plant food. Rich in nitrogen, phosphorus, and potassium. Promotes healthy growth and vibrant blooms. Safe for vegetables.",
    price: 18.99,
    image: fertilizer,
    category: "organic",
    inStock: true,
    rating: 4.9,
    reviews: 201,
  },
  {
    id: "4",
    name: "Premium Garden Tool Set",
    description: "Complete 3-piece gardening kit with wooden handles. Includes trowel, pruning shears, and hand rake. Built to last.",
    price: 29.99,
    image: tools,
    category: "tools",
    inStock: true,
    rating: 4.6,
    reviews: 156,
  },
  {
    id: "5",
    name: "Vegetable Seed Collection",
    description: "12 varieties including carrots, lettuce, peppers, and more. Perfect for starting your kitchen garden. Includes planting guide.",
    price: 24.99,
    image: seedVariety,
    category: "seeds",
    inStock: true,
    rating: 4.8,
    reviews: 178,
  },
  {
    id: "6",
    name: "Succulent Plant Trio",
    description: "Three beautiful low-maintenance succulents in decorative ceramic pots. Perfect for indoor spaces. Requires minimal watering.",
    price: 19.99,
    image: succulents,
    category: "plants",
    inStock: true,
    rating: 4.7,
    reviews: 92,
  },
  {
    id: "7",
    name: "Organic Camote (Sweet Potato)",
    description: "Freshly harvested organic camote, grown without synthetic pesticides. Naturally sweet and rich in fiber, great boiled, fried, or in ginataan. Sold per kilo.",
    price: 60,
    image: camote,
    category: "organic",
    inStock: true,
  },
  {
    id: "8",
    name: "Organic Kalabasa (Squash)",
    description: "Locally grown organic kalabasa with sweet, bright orange flesh. Rich in vitamin A and perfect for ginataang kalabasa, soups, and pinakbet. Sold per kilo.",
    price: 50,
    image: kalabasa,
    category: "organic",
    inStock: true,
  },
  {
    id: "9",
    name: "Organic Okra",
    description: "Tender, freshly picked organic okra pods. Ideal for sinigang, pinakbet, or simply steamed with bagoong. Sold per kilo.",
    price: 80,
    image: okra,
    category: "organic",
    inStock: true,
  },
  {
    id: "10",
    name: "Organic Repolyo (Cabbage)",
    description: "Crisp, fresh organic repolyo grown in healthy soil. Perfect for nilaga, pancit, lumpia, and salads. Sold per kilo.",
    price: 70,
    image: repolyo,
    category: "organic",
    inStock: true,
  },
  {
    id: "11",
    name: "Organic Talong (Eggplant)",
    description: "Glossy, freshly harvested organic talong. Great for tortang talong, ensaladang talong, and pinakbet. Sold per kilo.",
    price: 80,
    image: talong,
    category: "organic",
    inStock: true,
  },
];
