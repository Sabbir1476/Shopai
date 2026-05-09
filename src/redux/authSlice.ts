import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { supabase } from '../lib/supabase';
import { authApi } from '../services/api';
import type { AuthState, User } from '../types';

const initialState: AuthState = {
  user: null,
  session: null,
  loading: true,
  error: null,
};

export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async (_, { dispatch }) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      const profile = await authApi.getProfile(session.user.id);
      dispatch(setUser(profile));
      dispatch(setSession(session));
    }
    dispatch(setLoading(false));
  }
);

export const signUp = createAsyncThunk(
  'auth/signUp',
  async (params: { email: string; password: string; first_name: string; last_name: string }, { rejectWithValue }) => {
    try {
      const data = await authApi.signUp(params.email, params.password, {
        first_name: params.first_name,
        last_name: params.last_name,
      });
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (params: { email: string; password: string }, { dispatch, rejectWithValue }) => {
    try {
      const data = await authApi.signIn(params.email, params.password);
      if (data.user) {
        const profile = await authApi.getProfile(data.user.id);
        dispatch(setUser(profile));
        dispatch(setSession(data.session));
      }
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    await authApi.signOut();
    dispatch(setUser(null));
    dispatch(setSession(null));
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setSession: (state, action: PayloadAction<any>) => {
      state.session = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signUp.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { setUser, setSession, setLoading, clearError } = authSlice.actions;
export default authSlice.reducer;
