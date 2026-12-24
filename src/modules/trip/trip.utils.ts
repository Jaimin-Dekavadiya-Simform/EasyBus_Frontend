import { SeatCategory, FareMultipliers, Trip } from './trip.types';

// The fare rule below mirrors the backend exactly (trip.utils.ts in EasyBus_Backend):
// leg distance (km) x trip baseFare x the seat type multiplier, or DEFAULT when the trip has none.
// The server is the source of truth; these numbers are display only.

export const resolveFareMultiplier = (fareMultipliers: FareMultipliers, type: string): number =>
  (fareMultipliers as unknown as Record<string, number | undefined>)[type] ??
  fareMultipliers.DEFAULT;

export const roundFare = (amount: number): number => Math.round(amount * 100) / 100;

export const calculateSeatFare = (input: {
  distanceKm: number;
  baseFare: number;
  fareMultipliers: FareMultipliers;
  seatType: string;
}): number =>
  roundFare(
    input.distanceKm *
      input.baseFare *
      resolveFareMultiplier(input.fareMultipliers, input.seatType),
  );

export const getLegDistanceKm = (
  trip: Pick<Trip, 'route'>,
  sourceId: string,
  destinationId: string,
): number => {
  const stops = trip.route.routeStops;
  const source = stops.find((stop) => stop.stopId === sourceId);
  const destination = stops.find((stop) => stop.stopId === destinationId);
  if (!source || !destination) return 0;
  return destination.distanceFromOrigin_Km - source.distanceFromOrigin_Km;
};

export const getBoardingTime = (
  trip: Pick<Trip, 'route' | 'departureTime'>,
  stopId: string,
): Date => {
  const stop = trip.route.routeStops.find((routeStop) => routeStop.stopId === stopId);
  const departure = new Date(trip.departureTime);
  departure.setMinutes(departure.getMinutes() + (stop?.travelTimeFromOrigin_Min ?? 0));
  return departure;
};

export const formatInr = (amount: number): string =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const calculatePrice = (
  type: SeatCategory,
  tripData: { fareMultipliers: FareMultipliers; baseFare: number; calculatedDistance: number },
): string => {
  const { fareMultipliers, baseFare, calculatedDistance } = tripData;
  const multiplier = resolveFareMultiplier(fareMultipliers, type);
  return (baseFare * calculatedDistance * multiplier).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
};
