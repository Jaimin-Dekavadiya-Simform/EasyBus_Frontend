import { axiosClient } from '@/utils/axiosInstance';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { AuthResponse, LoginCredentials, LoginResponse, RegisterResponse } from './auth.types';
import { RegisterFormInput } from './auth.validation';

export const loginUser = createAsyncThunk<LoginResponse, LoginCredentials, { rejectValue: string }>(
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
      return thunkAPI.rejectWithValue('An unexpected error occurred.');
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
      return thunkAPI.rejectWithValue('An unexpected error occurred.');
    }
  },
);

export const registerUser = createAsyncThunk<
  RegisterResponse,
  RegisterFormInput,
  { rejectValue: string }
>('auth/register', async (userData, thunkAPI) => {
  try {
    const response = await axiosClient.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const message = error.response?.data?.message || error.message;
      return thunkAPI.rejectWithValue(message);
    }
    return thunkAPI.rejectWithValue('An unexpected error occurred.');
  }
});

export const resendEmail = createAsyncThunk<void, { email: string }, { rejectValue: string }>(
  'auth/resendEmail',
  async (data, thunkAPI) => {
    try {
      await axiosClient.post('/api/auth/resend-email', data);
      return;
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message || error.message;
        return thunkAPI.rejectWithValue(message);
      }
      return thunkAPI.rejectWithValue('An unexpected error occurred.');
    }
  },
);
