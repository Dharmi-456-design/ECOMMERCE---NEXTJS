export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  brand?: string;
  rating: number;
  isAvailable: boolean;
  createdAt?: string;
  updatedAt?: string;
}
