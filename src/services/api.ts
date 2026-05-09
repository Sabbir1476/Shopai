import { supabase } from '../lib/supabase';
import type { Product, Category, CartItem, WishlistItem, Order, Review, User, ShippingAddress } from '../types';

// Auth
export const authApi = {
  signUp: async (email: string, password: string, metadata: { first_name: string; last_name: string }) => {
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: metadata } });
    if (error) throw error;
    return data;
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  },

  getProfile: async (userId: string): Promise<User> => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  updateProfile: async (userId: string, updates: Partial<User>) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('user_id', userId)
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  getAllProfiles: async (): Promise<User[]> => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },
};

// Products
export const productsApi = {
  getAll: async (filters?: { category?: string; search?: string; minPrice?: number; maxPrice?: number; sortBy?: string; page?: number; limit?: number }): Promise<{ products: Product[]; total: number }> => {
    let query = supabase
      .from('products')
      .select('*, category:categories(*)', { count: 'exact' });

    if (filters?.category) {
      query = query.eq('category_id', filters.category);
    }
    if (filters?.search) {
      query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%,tags.cs.{${filters.search}}`);
    }
    if (filters?.minPrice !== undefined) {
      query = query.gte('price', filters.minPrice);
    }
    if (filters?.maxPrice !== undefined) {
      query = query.lte('price', filters.maxPrice);
    }
    if (filters?.sortBy) {
      const [field, dir] = filters.sortBy.split(':');
      query = query.order(field, { ascending: dir === 'asc' });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const page = filters?.page || 1;
    const limit = filters?.limit || 12;
    const from = (page - 1) * limit;
    query = query.range(from, from + limit - 1);

    const result = await query;
    if (result.error) throw result.error;
    return { products: result.data, total: result.count || 0 };
  },

  getFeatured: async (): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('featured', true)
      .order('rating', { ascending: false })
      .limit(8);
    if (error) throw error;
    return data;
  },

  getBySlug: async (slug: string): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  create: async (product: Partial<Product>): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select('*, category:categories(*)')
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  update: async (id: string, updates: Partial<Product>): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select('*, category:categories(*)')
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  delete: async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
  },

  getReviews: async (productId: string): Promise<Review[]> => {
    const { data, error } = await supabase
      .from('product_reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  addReview: async (review: Partial<Review>): Promise<Review> => {
    const { data, error } = await supabase
      .from('product_reviews')
      .insert(review)
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },
};

// Categories
export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    if (error) throw error;
    return data;
  },

  create: async (category: Partial<Category>): Promise<Category> => {
    const { data, error } = await supabase
      .from('categories')
      .insert(category)
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  update: async (id: string, updates: Partial<Category>): Promise<Category> => {
    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  delete: async (id: string) => {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
  },
};

// Cart
export const cartApi = {
  getItems: async (): Promise<CartItem[]> => {
    const { data, error } = await supabase
      .from('cart_items')
      .select('*, product:products(*, category:categories(*))')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  addItem: async (productId: string, quantity: number = 1): Promise<CartItem> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data: existing } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', user.id)
      .eq('product_id', productId)
      .maybeSingle();

    if (existing) {
      const { data, error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id)
        .select('*, product:products(*, category:categories(*))')
        .maybeSingle();
      if (error) throw error;
      return data;
    }

    const { data, error } = await supabase
      .from('cart_items')
      .insert({ user_id: user.id, product_id: productId, quantity })
      .select('*, product:products(*, category:categories(*))')
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  updateQuantity: async (id: string, quantity: number): Promise<CartItem> => {
    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', id)
      .select('*, product:products(*, category:categories(*))')
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  removeItem: async (id: string) => {
    const { error } = await supabase.from('cart_items').delete().eq('id', id);
    if (error) throw error;
  },

  clearCart: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase.from('cart_items').delete().eq('user_id', user.id);
    if (error) throw error;
  },
};

// Wishlist
export const wishlistApi = {
  getItems: async (): Promise<WishlistItem[]> => {
    const { data, error } = await supabase
      .from('wishlist_items')
      .select('*, product:products(*, category:categories(*))')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  addItem: async (productId: string): Promise<WishlistItem> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data, error } = await supabase
      .from('wishlist_items')
      .insert({ user_id: user.id, product_id: productId })
      .select('*, product:products(*, category:categories(*))')
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  removeItem: async (productId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { error } = await supabase
      .from('wishlist_items')
      .delete()
      .eq('user_id', user.id)
      .eq('product_id', productId);
    if (error) throw error;
  },

  isInWishlist: async (productId: string): Promise<boolean> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data, error } = await supabase
      .from('wishlist_items')
      .select('id')
      .eq('user_id', user.id)
      .eq('product_id', productId)
      .maybeSingle();
    if (error) throw error;
    return !!data;
  },
};

// Orders
export const ordersApi = {
  getAll: async (): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  getAllAdmin: async (): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  getById: async (id: string): Promise<Order> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  create: async (order: { items: any[]; total: number; shipping_address: ShippingAddress; payment_method: string }): Promise<Order> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { data, error } = await supabase
      .from('orders')
      .insert({ user_id: user.id, ...order })
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  updateStatus: async (id: string, status: Order['status']): Promise<Order> => {
    const { data, error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle();
    if (error) throw error;
    return data;
  },
};

// Analytics
export const analyticsApi = {
  getDashboardStats: async () => {
    const [productsRes, ordersRes, usersRes] = await Promise.all([
      supabase.from('products').select('id, price, stock, category_id', { count: 'exact' }),
      supabase.from('orders').select('id, total, status, created_at'),
      supabase.from('user_profiles').select('id, role', { count: 'exact' }),
    ]);

    if (productsRes.error) throw productsRes.error;
    if (ordersRes.error) throw ordersRes.error;
    if (usersRes.error) throw usersRes.error;

    const totalRevenue = ordersRes.data.reduce((sum, o) => sum + Number(o.total), 0);
    const totalOrders = ordersRes.data.length;
    const totalProducts = productsRes.count || 0;
    const totalUsers = usersRes.count || 0;
    const pendingOrders = ordersRes.data.filter(o => o.status === 'pending').length;

    const recentOrders = ordersRes.data.slice(0, 10);

    const monthlyRevenue: Record<string, number> = {};
    ordersRes.data.forEach(o => {
      const month = new Date(o.created_at).toISOString().slice(0, 7);
      monthlyRevenue[month] = (monthlyRevenue[month] || 0) + Number(o.total);
    });

    return {
      totalRevenue,
      totalOrders,
      totalProducts,
      totalUsers,
      pendingOrders,
      recentOrders,
      monthlyRevenue,
    };
  },
};
