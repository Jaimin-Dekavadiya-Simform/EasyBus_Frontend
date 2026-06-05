import { axiosClient } from '@/utils/axiosInstance';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { LoginCredentials, User } from './auth.types';
import { RegisterFormInput } from './auth.validation';
import { ApiResponse } from '@/types/response.types';

export const loginUser = createAsyncThunk<
  ApiResponse<User | null>,
  LoginCredentials,
  { rejectValue: string }
>('auth/login', async (userData, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post('/api/auth/login', userData);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    return rejectWithValue(axiosError.response?.data?.message || 'Failed to Login User');
  }
});

export const authenticateUser = createAsyncThunk<ApiResponse<User>, void, { rejectValue: string }>(
  'auth/authenticate',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/api/auth/me');
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      return rejectWithValue(axiosError.response?.data?.message || 'Failed to Authenticate User');
    }
  },
);

export const registerUser = createAsyncThunk<
  ApiResponse<string>,
  RegisterFormInput,
  { rejectValue: string }
>('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    return rejectWithValue(axiosError.response?.data?.message || 'Failed to Register User');
  }
});

export const resendEmail = createAsyncThunk<void, { email: string }, { rejectValue: string }>(
  'auth/resendEmail',
  async (data, { rejectWithValue }) => {
    try {
      await axiosClient.post('/api/auth/resend-email', data);
      return;
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      return rejectWithValue(axiosError.response?.data?.message || 'Failed to Resend Email');
    }
  },
);
