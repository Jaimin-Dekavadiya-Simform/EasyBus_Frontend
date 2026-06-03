import { SeatCategory, FareMultipliers } from './trip.types';

export const calculatePrice = (
  type: SeatCategory,
  tripData: { fareMultipliers: FareMultipliers; baseFare: number; calculatedDistance: number },
): string => {
  const { fareMultipliers, baseFare, calculatedDistance } = tripData;
  const multiplier = fareMultipliers[type] ?? 1;
  return (baseFare * calculatedDistance * multiplier).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
};
