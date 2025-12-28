export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  ingredients: string[];
  benefits: string[];
  weight: string;
  stock: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: "upi" | "cod";
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered";
  createdAt: Date;
}
