import { Seat } from '../trip/trip.types';

export type BookingStatus = 'CONFIRMED' | 'CANCELLED';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface BookingPassenger {
  id: string;
  seatId: string;
  seatLabel: string;
  seatType: string;
  name: string;
  age: number;
  gender: Gender | null;
  price: number;
}

export interface Booking {
  id: string;
  pnr: string;
  status: BookingStatus;
  tripId: string;
  orgId: string;
  fromStopId: string;
  toStopId: string;
  fromSequence: number;
  toSequence: number;
  totalFare: number;
  createdAt: string;
  cancelledAt: string | null;
  trip: { id: string; label: string; departureTime: string; arrivalTime: string };
  fromStop: { id: string; name: string };
  toStop: { id: string; name: string };
  passengers: BookingPassenger[];
}

export interface BookingListResponse {
  items: Booking[];
  page: number;
  limit: number;
  total: number;
}

export interface PassengerInput {
  seatId: string;
  name: string;
  age: number;
  gender?: Gender | undefined;
}

export interface CheckoutState {
  tripId: string;
  sourceId: string;
  destinationId: string;
  seats: Seat[];
  passengers: PassengerInput[];
}

export interface CreateBookingPayload {
  tripId: string;
  sourceId: string;
  destinationId: string;
  passengers: PassengerInput[];
}

export interface BookingError {
  message: string;
  status?: number | undefined;
  conflictingSeatIds?: string[] | undefined;
}

export interface BookingState {
  checkout: CheckoutState | null;
  conflictMessage: string;
  currentBooking: Booking | null;
  myBookings: { items: Booking[]; page: number; limit: number; total: number };
  createStatus: RequestStatus;
  createError: BookingError | null;
  listStatus: RequestStatus;
  listError: string;
  detailStatus: RequestStatus;
  detailError: BookingError | null;
  cancelStatusById: Record<string, RequestStatus>;
  cancelError: string;
}
