import { api } from "./api";

export interface Product {
  id: number;
  name: string;
  price: number;
  stock?: number;
  description?: string;
  image_url?: string;
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await api.get("/items");
  return (res.data?.payload ?? res.data) as Product[];
}
