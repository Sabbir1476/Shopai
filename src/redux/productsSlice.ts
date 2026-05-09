import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { productsApi, categoriesApi } from '../services/api';
import type { ProductsState, Product, Review } from '../types';

const initialState: ProductsState = {
  products: [],
  featured: [],
  current: null,
  categories: [],
  reviews: [],
  loading: false,
  error: null,
  filters: {
    category: '',
    search: '',
    minPrice: 0,
    maxPrice: 10000,
    sortBy: 'created_at:desc',
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
  },
};

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { products: ProductsState };
      const { filters, pagination } = state.products;
      const result = await productsApi.getAll({
        category: filters.category || undefined,
        search: filters.search || undefined,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        sortBy: filters.sortBy || undefined,
        page: pagination.page,
        limit: pagination.limit,
      });
      return result;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchFeatured = createAsyncThunk(
  'products/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      return await productsApi.getFeatured();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchProductBySlug = createAsyncThunk(
  'products/fetchBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      return await productsApi.getBySlug(slug);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/create',
  async (product: Partial<Product>, { rejectWithValue }) => {
    try {
      return await productsApi.create(product);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, updates }: { id: string; updates: Partial<Product> }, { rejectWithValue }) => {
    try {
      return await productsApi.update(id, updates);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await productsApi.delete(id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await categoriesApi.getAll();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchReviews = createAsyncThunk(
  'products/fetchReviews',
  async (productId: string, { rejectWithValue }) => {
    try {
      return await productsApi.getReviews(productId);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addReview = createAsyncThunk(
  'products/addReview',
  async (review: Partial<Review>, { rejectWithValue }) => {
    try {
      return await productsApi.addReview(review);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<Partial<ProductsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    clearCurrentProduct: (state) => {
      state.current = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.pagination.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchFeatured.pending, (state) => { state.loading = true; })
      .addCase(fetchFeatured.fulfilled, (state, action) => { state.loading = false; state.featured = action.payload; })
      .addCase(fetchFeatured.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchProductBySlug.pending, (state) => { state.loading = true; })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => { state.loading = false; state.current = action.payload; })
      .addCase(fetchProductBySlug.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(createProduct.fulfilled, (state, action) => { state.products.unshift(action.payload); })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const idx = state.products.findIndex(p => p.id === action.payload.id);
        if (idx !== -1) state.products[idx] = action.payload;
        if (state.current?.id === action.payload.id) state.current = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(p => p.id !== action.payload);
      })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload; })
      .addCase(fetchReviews.fulfilled, (state, action) => { state.reviews = action.payload; })
      .addCase(addReview.fulfilled, (state, action) => { state.reviews.unshift(action.payload); });
  },
});

export const { setFilter, setPage, clearFilters, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
