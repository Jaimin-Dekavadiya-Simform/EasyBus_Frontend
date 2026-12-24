import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { ApiResponse } from '@/types/response.types';
import { axiosClient } from '@/utils/axiosInstance';
import { Booking, BookingError, BookingListResponse, CreateBookingPayload } from './booking.types';

type ErrorBody = { message?: string; details?: { conflictingSeatIds?: string[] } };

const toBookingError = (error: unknown, fallback: string): BookingError => {
  const axiosError = error as AxiosError<ErrorBody>;
  return {
    message: axiosError.response?.data?.message || fallback,
    status: axiosError.response?.status,
    conflictingSeatIds: axiosError.response?.data?.details?.conflictingSeatIds,
  };
};

export const createBooking = createAsyncThunk<
  ApiResponse<Booking>,
  { payload: CreateBookingPayload; idempotencyKey: string },
  { rejectValue: BookingError }
>('booking/createBooking', async ({ payload, idempotencyKey }, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post<ApiResponse<Booking>>('api/booking', payload, {
      headers: { 'Idempotency-Key': idempotencyKey },
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(toBookingError(error, 'Failed to create booking'));
  }
});

export const fetchMyBookings = createAsyncThunk<
  ApiResponse<BookingListResponse>,
  { page: number; limit: number },
  { rejectValue: string }
>('booking/fetchMyBookings', async (params, { rejectWithValue }) => {
  try {
    const response = await axiosClient.get<ApiResponse<BookingListResponse>>('api/booking/mine', {
      params,
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(toBookingError(error, 'Failed to fetch bookings').message);
  }
});

export const fetchBookingById = createAsyncThunk<
  ApiResponse<Booking>,
  string,
  { rejectValue: BookingError }
>('booking/fetchBookingById', async (id, { rejectWithValue }) => {
  try {
    const response = await axiosClient.get<ApiResponse<Booking>>(`api/booking/${id}`);
    return response.data;
  } catch (error) {
    return rejectWithValue(toBookingError(error, 'Failed to fetch booking'));
  }
});

export const cancelBooking = createAsyncThunk<
  ApiResponse<Booking>,
  string,
  { rejectValue: string }
>('booking/cancelBooking', async (id, { rejectWithValue }) => {
  try {
    const response = await axiosClient.patch<ApiResponse<Booking>>(`api/booking/${id}/cancel`);
    return response.data;
  } catch (error) {
    return rejectWithValue(toBookingError(error, 'Failed to cancel booking').message);
  }
});
