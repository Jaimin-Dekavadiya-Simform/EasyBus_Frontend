import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Seat } from '../trip/trip.types';
import { cancelBooking, createBooking, fetchBookingById, fetchMyBookings } from './booking.service';
import { BookingState, CheckoutState, PassengerInput } from './booking.types';

export const CHECKOUT_STORAGE_KEY = 'easybus:checkout';

const emptyList = { items: [], page: 0, limit: 20, total: 0 };

const isCheckoutState = (value: unknown): value is CheckoutState => {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.tripId === 'string' &&
    typeof v.sourceId === 'string' &&
    typeof v.destinationId === 'string' &&
    Array.isArray(v.seats) &&
    Array.isArray(v.passengers)
  );
};

const loadCheckout = (): CheckoutState | null => {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isCheckoutState(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const initialState: BookingState = {
  checkout: loadCheckout(),
  conflictMessage: '',
  currentBooking: null,
  myBookings: emptyList,
  createStatus: 'idle',
  createError: null,
  listStatus: 'idle',
  listError: '',
  detailStatus: 'idle',
  detailError: null,
  cancelStatusById: {},
  cancelError: '',
};

// Passenger entries follow the selected seats; keep what was typed for seats that stay selected.
const syncPassengers = (checkout: CheckoutState) => {
  checkout.passengers = checkout.passengers.filter((passenger) =>
    checkout.seats.some((seat) => seat.id === passenger.seatId),
  );
};

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    // Starts a checkout for a trip leg, and drops the picked seats when the trip or leg changes.
    setCheckoutTrip: (
      state,
      action: PayloadAction<{ tripId: string; sourceId: string; destinationId: string }>,
    ) => {
      const { tripId, sourceId, destinationId } = action.payload;
      const current = state.checkout;
      if (
        current &&
        current.tripId === tripId &&
        current.sourceId === sourceId &&
        current.destinationId === destinationId
      ) {
        return;
      }
      state.checkout = { tripId, sourceId, destinationId, seats: [], passengers: [] };
    },
    setCheckoutSeats: (state, action: PayloadAction<Seat[]>) => {
      if (!state.checkout) return;
      state.checkout.seats = action.payload;
      syncPassengers(state.checkout);
    },
    toggleCheckoutSeat: (state, action: PayloadAction<Seat>) => {
      if (!state.checkout) return;
      const seat = action.payload;
      const exists = state.checkout.seats.some((s) => s.id === seat.id);
      state.checkout.seats = exists
        ? state.checkout.seats.filter((s) => s.id !== seat.id)
        : [...state.checkout.seats, seat];
      syncPassengers(state.checkout);
    },
    setPassengers: (state, action: PayloadAction<PassengerInput[]>) => {
      if (!state.checkout) return;
      state.checkout.passengers = action.payload;
    },
    // Drops picked seats whose bit is no longer '1' in the freshly fetched journey bitmask.
    pruneUnavailableSeats: (state, action: PayloadAction<string>) => {
      if (!state.checkout) return;
      const bitmask = action.payload;
      const kept = state.checkout.seats.filter(
        (seat) => seat.bitIndex !== undefined && bitmask[seat.bitIndex] === '1',
      );
      if (kept.length !== state.checkout.seats.length) {
        state.checkout.seats = kept;
        syncPassengers(state.checkout);
      }
    },
    removeSeats: (state, action: PayloadAction<string[]>) => {
      if (!state.checkout) return;
      state.checkout.seats = state.checkout.seats.filter((s) => !action.payload.includes(s.id));
      syncPassengers(state.checkout);
    },
    clearCheckout: (state) => {
      state.checkout = null;
      state.createStatus = 'idle';
      state.createError = null;
    },
    setConflictMessage: (state, action: PayloadAction<string>) => {
      state.conflictMessage = action.payload;
    },
    clearConflictMessage: (state) => {
      state.conflictMessage = '';
    },
    clearCreateError: (state) => {
      state.createStatus = 'idle';
      state.createError = null;
    },
    resetMyBookings: (state) => {
      state.myBookings = emptyList;
      state.listStatus = 'idle';
      state.listError = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        state.currentBooking = action.payload.data;
        state.detailStatus = 'succeeded';
        state.detailError = null;
        // The list is stale now; it is refetched when My Bookings opens.
        state.myBookings = emptyList;
        state.listStatus = 'idle';
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = action.payload ?? { message: 'Failed to create booking' };
      })

      .addCase(fetchMyBookings.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = '';
      })
      .addCase(fetchMyBookings.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        const { items, page, limit, total } = action.payload.data;
        // Page 1 replaces the list, later pages append.
        state.myBookings = {
          items: page === 1 ? items : [...state.myBookings.items, ...items],
          page,
          limit,
          total,
        };
      })
      .addCase(fetchMyBookings.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.payload ?? 'Failed to fetch bookings';
      })

      .addCase(fetchBookingById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchBookingById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.currentBooking = action.payload.data;
      })
      .addCase(fetchBookingById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload ?? { message: 'Failed to fetch booking' };
      })

      .addCase(cancelBooking.pending, (state, action) => {
        state.cancelStatusById[action.meta.arg] = 'loading';
        state.cancelError = '';
      })
      .addCase(cancelBooking.fulfilled, (state, action) => {
        const updated = action.payload.data;
        state.cancelStatusById[updated.id] = 'succeeded';
        state.myBookings.items = state.myBookings.items.map((b) =>
          b.id === updated.id ? updated : b,
        );
        if (state.currentBooking?.id === updated.id) state.currentBooking = updated;
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.cancelStatusById[action.meta.arg] = 'failed';
        state.cancelError = action.payload ?? 'Failed to cancel booking';
      });
  },
});

export const {
  setCheckoutTrip,
  setCheckoutSeats,
  toggleCheckoutSeat,
  setPassengers,
  pruneUnavailableSeats,
  removeSeats,
  clearCheckout,
  setConflictMessage,
  clearConflictMessage,
  clearCreateError,
  resetMyBookings,
} = bookingSlice.actions;
export const bookingReducer = bookingSlice.reducer;
