import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: "Eyeglasses" | "Sunglasses" | "Computer Glasses" | "Contact Lenses" | "Kids" | "Luxury";
  shape: "Aviator" | "Round" | "Cat-Eye" | "Rectangle" | "Square";
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  { id: "ao-001", name: "Aurum Aviator", brand: "RayBan", category: "Sunglasses", shape: "Aviator", price: 8499, mrp: 12999, rating: 4.8, reviews: 214, image: p1, description: "Hand-polished 18K gold-tone aviators with polarized brown lenses. Lightweight titanium core." },
  { id: "ao-002", name: "Maison Tortoise", brand: "Vogue", category: "Eyeglasses", shape: "Round", price: 6299, mrp: 8999, rating: 4.9, reviews: 318, image: p2, description: "Italian acetate round frames in classic tortoiseshell. Crafted in Cadore." },
  { id: "ao-003", name: "Riviera Cat-Eye", brand: "Carrera", category: "Sunglasses", shape: "Cat-Eye", price: 9999, mrp: 14500, rating: 4.7, reviews: 142, image: p3, description: "Sculpted cat-eye silhouette in glossy cognac with bronze temples." },
  { id: "ao-004", name: "Noir Rectangle", brand: "Oakley", category: "Eyeglasses", shape: "Rectangle", price: 5499, mrp: 7999, rating: 4.6, reviews: 96, image: p4, description: "Minimalist black acetate rectangles. Quiet luxury for everyday wear." },
  { id: "ao-005", name: "Lumière Blue Shield", brand: "Fastrack", category: "Computer Glasses", shape: "Square", price: 3499, mrp: 4999, rating: 4.5, reviews: 421, image: p4, description: "Anti-glare blue-light filtering lenses for long screen days." },
  { id: "ao-006", name: "Sienna Round", brand: "Vogue", category: "Eyeglasses", shape: "Round", price: 5999, mrp: 8500, rating: 4.8, reviews: 187, image: p2, description: "Warm tortoise round frame, ultra-light, hypoallergenic." },
  { id: "ao-007", name: "Champagne Aviator", brand: "RayBan", category: "Sunglasses", shape: "Aviator", price: 10999, mrp: 15999, rating: 4.9, reviews: 502, image: p1, description: "Signature champagne gold aviators with UV400 polarized glass." },
  { id: "ao-008", name: "Atelier Square", brand: "Oakley", category: "Luxury", shape: "Square", price: 14999, mrp: 19999, rating: 5.0, reviews: 64, image: p4, description: "Limited edition atelier square. Hand-finished hinges, Italian acetate." },
];

export const brands = ["RayBan", "Oakley", "Vogue", "Carrera", "Fastrack"];
export const shapes = ["Aviator", "Round", "Cat-Eye", "Rectangle", "Square"];
export const categories = ["Eyeglasses", "Sunglasses", "Computer Glasses", "Contact Lenses", "Kids", "Luxury"];
