export interface TripState {
  trips: TripListItem[];
  selectedTrip: Trip | null;
  isInitialized: boolean;
  isLoading: boolean;
  isError: boolean;
  message: string;
}
export enum TripStatus {
  SCHEDULED = 'SCHEDULED',
  BOARDING = 'BOARDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}
export type TripListItem = {
  fareMultipliers: JSON;
  label: string;
  orgId: string;
  routeId: string;
  conductorId: string;
  busId: string;
  driverName: string;
  driverLicense: string;
  departureTime: Date;
  baseFare: number;
  id: string;
  arrivalTime: Date;
  status: TripStatus;
  createdAt: Date;
  calculatedDuration_Min: number;
  calculatedDistance_Km: number;
  totalAvailableSeats: number;
  totalSeats: number;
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
  departureTime: Date;
  arrivalTime: Date;
  baseFare: number;
  totalSeats: number;
  status: string;
  createdAt: Date;
  fareMultipliers: FareMultipliers;
  organization: Organization;
  route: Route;
  conductor: Conductor;
  bus: Bus;
  tripSegments: TripSegment[];
  metrics: Metrics;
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
  createdAt: Date;
}

export interface Config {
  decks: {
    lower: Deck;
    upper?: Deck;
  };
  dimensions: Dimensions;
  totalSeats: number;
}

export interface Deck {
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
  SEAT: number;
  DEFAULT: number;
  SLEEPER: number;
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
  createdAt: Date;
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
}

export interface TripSegment {
  id: string;
  tripId: string;
  fromStopId: string;
  toStopId: string;
  sequenceOrder: number;
  availableSeats: number;
}
