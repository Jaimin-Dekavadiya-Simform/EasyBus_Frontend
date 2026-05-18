import { axiosClient } from '@/utils/axiosInstance';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { AuthResponse, AuthState, LoginCredentials, RegisterResponse } from './authTypes';
import { RegisterFormInput } from './authSchema';

const initialState: AuthState = {
  user: null,
  isInitialized: false,
  isLoading: false,
  isError: false,
  message: '',
  emailToBeVerified: '',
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
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
      }
    }
  },
);

export const registerUser = createAsyncThunk<
  RegisterResponse,
  RegisterFormInput,
  { rejectValue: string }
>('auth/register', async (userData, thunkApi) => {
  try {
    const response = await axiosClient.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.log(error);
      const message = error.response?.data?.message || error.message;
      return thunkApi.rejectWithValue(message);
    }
  }
});

export const resendEmail = createAsyncThunk<void, { email: string }, { rejectValue: string }>(
  'auth/resendEmail',
  async (data, thunkApi) => {
    try {
      await axiosClient.post('/api/auth/resend-email', data);
      return;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        const message = error.response?.data?.message || error.message;
        return thunkApi.rejectWithValue(message);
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
      })
      .addCase(registerUser.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;
        state.emailToBeVerified = action.payload.data;
        if (action.payload.statusCode === 200) {
          state.message = 'user already registered with this email, Please verify your email';
        } else {
          state.message = 'Please verify your email';
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.emailToBeVerified = '';
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
      })
      .addCase(resendEmail.pending, (state) => {
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(resendEmail.fulfilled, (state) => {
        state.isError = false;
        state.isLoading = false;
        state.message = 'Email Sent Successfully';
      })
      .addCase(resendEmail.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
      });
  },
});
export const authReducer = authSlice.reducer;
