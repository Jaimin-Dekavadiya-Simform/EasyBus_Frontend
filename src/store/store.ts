import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '@/modules/auth/auth.slice';
import { stopReducer } from '@/modules/stops/stops.slice';
import { tripReducer } from '@/modules/trip/trip.slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    stop: stopReducer,
    trip: tripReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
