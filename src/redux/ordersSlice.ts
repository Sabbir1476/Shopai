import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ordersApi } from '../services/api';
import type { OrdersState, Order, ShippingAddress } from '../types';

const initialState: OrdersState = {
  orders: [],
  current: null,
  loading: false,
  error: null,
};

export const fetchOrders = createAsyncThunk(
  'orders/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await ordersApi.getAll();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchAllOrders = createAsyncThunk(
  'orders/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await ordersApi.getAllAdmin();
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await ordersApi.getById(id);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const createOrder = createAsyncThunk(
  'orders/create',
  async (order: { items: any[]; total: number; shipping_address: ShippingAddress; payment_method: string }, { rejectWithValue }) => {
    try {
      return await ordersApi.create(order);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }: { id: string; status: Order['status'] }, { rejectWithValue }) => {
    try {
      return await ordersApi.updateStatus(id, status);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => { state.current = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchOrders.fulfilled, (state, action) => { state.loading = false; state.orders = action.payload; })
      .addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchAllOrders.pending, (state) => { state.loading = true; })
      .addCase(fetchAllOrders.fulfilled, (state, action) => { state.loading = false; state.orders = action.payload; })
      .addCase(fetchAllOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchOrderById.fulfilled, (state, action) => { state.current = action.payload; })
      .addCase(createOrder.fulfilled, (state, action) => { state.orders.unshift(action.payload); })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.orders.findIndex(o => o.id === action.payload.id);
        if (idx !== -1) state.orders[idx] = action.payload;
      });
  },
});

export const { clearCurrentOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
