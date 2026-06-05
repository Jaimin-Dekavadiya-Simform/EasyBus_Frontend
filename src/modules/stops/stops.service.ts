import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { ApiResponse } from '@/types/response.types';
import { Stop } from './stops.types';
import { axiosClient } from '@/utils/axiosInstance';

export const fetchStops = createAsyncThunk<ApiResponse<Stop[]>, void, { rejectValue: string }>(
  'stop/fetchStops',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get<ApiResponse<Stop[]>>('/api/route/stop');
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      return rejectWithValue(axiosError.response?.data?.message || 'Failed to fetch stops');
    }
  },
);
