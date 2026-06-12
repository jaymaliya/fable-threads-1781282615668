export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  tag?: string;
}

export const PRODUCTS: Product[] = [
  {
    "id": "p1",
    "name": "Daydreamer Tee",
    "price": 500,
    "description": "Hand-drawn mountain scene, a figure flat on the grass, clouds overhead. The back says everything you need to hear.",
    "image": "/product-1.jpg",
    "tag": "Bestseller"
  },
  {
    "id": "p2",
    "name": "Grow Through Tee",
    "price": 200,
    "description": "Botanical engraving arched over a single wildflower. Clean white base, forest green print, says what it means.",
    "image": "/product-2.jpg",
    "tag": null
  },
  {
    "id": "p3",
    "name": "Midnight Drive Tee",
    "price": 300,
    "description": "Full-chest cinematic print — wet asphalt, city glow, a car pulling away. Wear it like a film still.",
    "image": "/product-3.jpg",
    "tag": "New Drop"
  },
  {
    "id": "p4",
    "name": "Own Path Tee",
    "price": 400,
    "description": "Left chest block text, navy base, nothing extra. The kind of piece you reach for without thinking.",
    "image": "/product-4.jpg",
    "tag": null
  }
];

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
