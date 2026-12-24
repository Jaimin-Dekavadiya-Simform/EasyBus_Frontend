import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '@/modules/auth/auth.slice';
import { stopReducer } from '@/modules/stops/stops.slice';
import { tripReducer } from '@/modules/trip/trip.slice';
import { bookingReducer, CHECKOUT_STORAGE_KEY } from '@/modules/booking/booking.slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    stop: stopReducer,
    trip: tripReducer,
    booking: bookingReducer,
  },
});

// Mirror the checkout (picked seats and passenger details) to sessionStorage, so a page refresh
// in the middle of the checkout flow does not lose it.
let lastCheckout = store.getState().booking.checkout;
store.subscribe(() => {
  const checkout = store.getState().booking.checkout;
  if (checkout === lastCheckout) return;
  lastCheckout = checkout;
  try {
    if (checkout) {
      sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkout));
    } else {
      sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
    }
  } catch {
    // Storage can be unavailable (private mode, quota); the checkout then lives in memory only.
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
