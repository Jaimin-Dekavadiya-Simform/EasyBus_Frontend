import { Stop } from '../stops/stops.types';

export interface TripState {
  tripListData: TripListResponse | null;
  selectedTrip: Trip | null;
  isInitialized: boolean;
  isLoading: boolean;
  isError: boolean;
  message: string;
}

export type TripListResponse = {
  trips: TripListItem[];
  metadata: {
    sourceId: string;
    destinationId: string;
    sourceName: string;
    destinationName: string;
  };
};
export type TripListItem = {
  id: string;
  label: string;
  orgId: string;
  routeId: string;
  conductorId: string;
  busId: string;
  driverName: string;
  driverLicense: string;
  departureTime: string;
  arrivalTime: string;
  baseFare: number;
  totalSeats: number;
  status: TripStatus;
  createdAt: string;
  fareMultipliers: FareMultipliers;
  calculatedDistance: number;
  calculatedTravelTime: number;
  totalAvailableSeats: number;
  SrcTravelTimeFromOrigin_Min: number;
  DstTravelTimeFromOrigin_Min: number;
  sourceName: string;
  destinationName: string;
};

export type FetchTripsParams = {
  sourceId: string;
  destinationId: string;
  departureDate: string;
};
export type FetchTripParams = {
  sourceId: string;
  destinationId: string;
  tripId: string;
};
export interface Trip {
  id: string;
  label: string;
  orgId: string;
  routeId: string;
  conductorId: string;
  busId: string;
  driverName: string;
  driverLicense: string;
  departureTime: string;
  arrivalTime: string;
  baseFare: number;
  totalSeats: number;
  status: string;
  createdAt: string;
  fareMultipliers: FareMultipliers;
  organization: Organization;
  route: Route;
  conductor: Conductor;
  bus: Bus;
  tripSegments: TripSegment[];
  metrics: Metrics;
  sourceId: string;
  destinationId: string;
}

export interface Bus {
  id: string;
  label: string;
  orgId: string;
  layoutId: string;
  registrationNumber: string;
  busClass: string;
  layout: Layout;
}

export interface Layout {
  id: string;
  layoutName: string;
  config: Config;
  createdAt: string;
}

export interface Config {
  decks: {
    lower: Seat[];
    upper?: Seat[];
  };
  dimensions: Dimensions;
  totalSeats: number;
}

export interface Seat {
  id: string;
  col: number;
  row: number;
  type: SeatType;
  label: string;
  colSpan: number;
  rowSpan: number;
  bitIndex?: number;
}

export enum SeatType {
  Conductor = 'CONDUCTOR',
  Door = 'DOOR',
  Driver = 'DRIVER',
  Seat = 'SEAT',
  Sleeper = 'SLEEPER',
}

export interface Dimensions {
  rows: number;
  columns: number;
  noOfDecks: number;
}

export interface Conductor {
  firstName: string;
  lastName: string;
}

export interface FareMultipliers {
  DEFAULT: number;
  SEAT?: number;
  SLEEPER?: number;
}

export interface Metrics {
  calculatedDistance: number;
  calculatedTravelTime: number;
  totalAvailableSeats: number;
  mergedJourneyBitmask: string;
}

export interface Organization {
  id: string;
  tenantId: string;
  name: string;
  contactEmail: string;
  createdAt: string;
}

export interface Route {
  id: string;
  label: string;
  orgId: string;
  routeStops: RouteStop[];
}

export interface RouteStop {
  id: string;
  stopId: string;
  routeId: string;
  sequenceOrder: number;
  distanceFromOrigin_Km: number;
  travelTimeFromOrigin_Min: number;
  stop: Stop;
}

export interface TripSegment {
  id: string;
  tripId: string;
  fromStopId: string;
  toStopId: string;
  sequenceOrder: number;
  availableSeats: number;
}
export type SeatCategory = 'SEAT' | 'DEFAULT' | 'SLEEPER';

export interface TripProps {
  base_fare: number;
  calculatedDistance: number;
  fareMultipliers: Partial<Record<SeatCategory, number>>;
}

export enum TripStatus {
  SCHEDULED = 'SCHEDULED',
  BOARDING = 'BOARDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}
