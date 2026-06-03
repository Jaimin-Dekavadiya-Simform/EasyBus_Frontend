import { createSlice } from '@reduxjs/toolkit';
import { StatusMessage } from '@/types/response.types';
import { fetchTrips, fetchTripById } from './trip.service';
import { TripState } from './trip.types';

const initialState: TripState = {
  tripListData: null,
  selectedTrip: null,
  isInitialized: false,
  isLoading: false,
  isError: false,
  message: '',
};

export const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    clearSelectedTrip: (state) => {
      state.selectedTrip = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrips.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(fetchTrips.fulfilled, (state, action) => {
        console.log(action.payload);
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;

        if (action.payload.status === StatusMessage.SUCCESS) {
          state.tripListData = action.payload.data;
        }
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
        state.tripListData = null;
      })

      .addCase(fetchTripById.pending, (state) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = true;
        state.message = '';
      })
      .addCase(fetchTripById.fulfilled, (state, action) => {
        state.isInitialized = true;
        state.isError = false;
        state.isLoading = false;

        if (action.payload.status === StatusMessage.SUCCESS) {
          state.selectedTrip = action.payload.data;
        }
      })
      .addCase(fetchTripById.rejected, (state, action) => {
        state.isInitialized = true;
        state.isError = true;
        state.isLoading = false;
        state.message = action.payload || 'something went wrong';
        state.selectedTrip = null;
      });
  },
});

export const { clearSelectedTrip } = tripSlice.actions;
export const tripReducer = tripSlice.reducer;
