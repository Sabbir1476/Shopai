export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  avatar_url: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_price: number;
  category_id: string;
  category?: Category;
  images: string[];
  stock: number;
  rating: number;
  num_reviews: number;
  featured: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string;
  comment: string;
  created_at: string;
  user?: Pick<User, 'first_name' | 'last_name' | 'avatar_url'>;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  product?: Product;
  created_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  product?: Product;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  shipping_address: ShippingAddress;
  payment_method: string;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface AuthState {
  user: User | null;
  session: any | null;
  loading: boolean;
  error: string | null;
}

export interface ProductsState {
  products: Product[];
  featured: Product[];
  current: Product | null;
  categories: Category[];
  reviews: Review[];
  loading: boolean;
  error: string | null;
  filters: {
    category: string;
    search: string;
    minPrice: number;
    maxPrice: number;
    sortBy: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface CartState {
  items: CartItem[];
  loading: boolean;
  error: string | null;
}

export interface WishlistState {
  items: WishlistItem[];
  loading: boolean;
  error: string | null;
}

export interface OrdersState {
  orders: Order[];
  current: Order | null;
  loading: boolean;
  error: string | null;
}

export interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean;
  mobileMenuOpen: boolean;
}
