import { createSlice } from '@reduxjs/toolkit';
import { StatusMessage } from '@/types/response.types';
import { fetchStops } from './stops.service';
import { StopState } from './stops.types';

const initialState: StopState = {
  stops: [],
  isInitialized: false,
  isLoading: false,
  isError: false,
  message: '',
};

export const stopSlice = createSlice({
  name: 'stop',
  initialState,
  reducers: {
    clearStops: (state) => {
      state.stops = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStops.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(fetchStops.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;

        if (action.payload.status === StatusMessage.SUCCESS) {
          state.stops = action.payload.data;
        }
      })
      .addCase(fetchStops.rejected, (state, action) => {
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
        state.stops = [];
      });
  },
});

export const { clearStops } = stopSlice.actions;
export const stopReducer = stopSlice.reducer;
