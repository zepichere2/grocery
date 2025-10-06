export type UserRole = 'buyer' | 'seller';

export type StoreType = 'kirana' | 'supermarket' | 'quick_mart';

export type OrderStatus = 'pending' | 'confirmed' | 'packed' | 'picked' | 'on_the_way' | 'delivered' | 'cancelled';

export type PaymentMethod = 'wallet' | 'upi' | 'card' | 'netbanking' | 'cod';

export type PaymentStatus = 'pending' | 'completed' | 'failed';

export type DeliveryType = 'fast' | 'scheduled';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  latitude: number | null;
  longitude: number | null;
  is_default: boolean;
  created_at: string;
}

export interface Store {
  id: string;
  seller_id: string;
  store_name: string;
  store_type: StoreType;
  description: string | null;
  address: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number | null;
  longitude: number | null;
  phone: string;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  image_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  store_id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  unit: string;
  stock_quantity: number;
  image_urls: string[];
  is_available: boolean;
  created_at: string;
  updated_at: string;
  store?: Store;
  category?: Category;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
  product?: Product;
}

export interface Order {
  id: string;
  buyer_id: string;
  address_id: string;
  order_number: string;
  total_amount: number;
  delivery_fee: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  delivery_type: DeliveryType;
  scheduled_time: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  address?: Address;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  store_id: string;
  quantity: number;
  price: number;
  created_at: string;
  product?: Product;
  store?: Store;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  order_id: string | null;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface Promotion {
  id: string;
  store_id: string | null;
  title: string;
  description: string;
  image_url: string | null;
  discount_percent: number | null;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}
