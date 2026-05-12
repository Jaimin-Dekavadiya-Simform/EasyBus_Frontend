import { axiosClient } from '@/utils/axiosInstance';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { AuthResponse, AuthState, LoginCredentials } from './authTypes';

const initialState: AuthState = {
  user: null,
  isInitialized: false,
  isLoading: false,
  isError: false,
  message: '',
};

export const loginUser = createAsyncThunk<AuthResponse, LoginCredentials, { rejectValue: string }>(
  'auth/login',
  async (userData, thunkAPI) => {
    try {
      const response = await axiosClient.post('/api/auth/login', userData);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
      }
    }
  },
);

export const authenticateUser = createAsyncThunk<AuthResponse, void, { rejectValue: string }>(
  'auth/authenticate',
  async (_, thunkAPI) => {
    try {
      const response = await axiosClient.get('/api/auth/me');
      console.log(response);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
      }
    }
  },
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        state.user = action.payload.data;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
      })
      .addCase(authenticateUser.pending, (state) => {
        state.isInitialized = false;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(authenticateUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        state.user = action.payload.data;
      })
      .addCase(authenticateUser.rejected, (state) => {
        state.isInitialized = true;
        state.isLoading = false;
      });
  },
});
export const authReducer = authSlice.reducer;
