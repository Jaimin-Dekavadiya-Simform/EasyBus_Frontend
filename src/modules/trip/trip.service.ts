import { ApiResponse } from '@/types/response.types';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { FetchTripParams, FetchTripsParams, Trip, TripListItem } from './trip.types';
import { axiosClient } from '@/utils/axiosInstance';
import { AxiosError } from 'axios';

export const fetchTrips = createAsyncThunk<
  ApiResponse<TripListItem[]>,
  FetchTripsParams,
  { rejectValue: string }
>('trip/fetchTrips', async (params, { rejectWithValue }) => {
  try {
    const response = await axiosClient.get<ApiResponse<TripListItem[]>>('api/trips/search', {
      params,
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    return rejectWithValue(axiosError.response?.data?.message || 'Failed to fetch trips');
  }
});

export const fetchTripById = createAsyncThunk<
  ApiResponse<Trip>,
  FetchTripParams,
  { rejectValue: string }
>('trip/fetchTripById', async (params, { rejectWithValue }) => {
  try {
    const response = await axiosClient.get<ApiResponse<Trip>>(`/trips`, { params });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    return rejectWithValue(axiosError.response?.data?.message || 'Failed to fetch trip details');
  }
});
