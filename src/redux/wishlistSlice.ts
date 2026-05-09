import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { wishlistApi } from '../services/api';
import type { WishlistState } from '../types';

const initialState: WishlistState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await wishlistApi.getItems();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addToWishlist = createAsyncThunk(
  'wishlist/add',
  async (productId: string, { rejectWithValue }) => {
    try {
      return await wishlistApi.addItem(productId);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeFromWishlist = createAsyncThunk(
  'wishlist/remove',
  async (productId: string, { rejectWithValue }) => {
    try {
      await wishlistApi.removeItem(productId);
      return productId;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWishlist.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchWishlist.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(addToWishlist.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter(i => i.product_id !== action.payload);
      });
  },
});

export default wishlistSlice.reducer;
