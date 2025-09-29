export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  image: string;
  category: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  products: Product[];
}