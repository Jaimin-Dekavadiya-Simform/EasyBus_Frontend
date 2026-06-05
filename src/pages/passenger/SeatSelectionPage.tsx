import { SeatSelectionGrid } from '@/components/trips/SeatLayout';
import { TripDetailsPanel } from '@/components/trips/TripDetailPanel';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { fetchTripById } from '@/modules/trip/trip.service';
import { Seat } from '@/modules/trip/trip.types';
import { Box, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const SeatSelectionPage = () => {
  const [params] = useSearchParams();
  const sourceId = params.get('sourceId') || '';
  const destinationId = params.get('destinationId') || '';
  const tripId = params.get('tripId') || '';
  const dispatch = useAppDispatch();
  const { selectedTrip, isLoading, message, isError } = useAppSelector((state) => state.trip);
  useEffect(() => {
    dispatch(fetchTripById({ tripId, sourceId, destinationId }));
  }, [tripId, sourceId, destinationId, dispatch]);
  const handleBookSeats = (selectedSeats: Seat[]) => {
    console.log('Proceeding to checkout with seats:', selectedSeats);
  };
  if (isLoading) {
    return (
      <Box
        sx={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}
      >
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return <>{message}</>;
  }
  if (!selectedTrip) {
    return <>Trip not Found</>;
  }
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: '6fr 6fr' },
        gap: 1,
        alignItems: 'stretch',
        width: '100%',
        height: '80%',
      }}
    >
      <Box>
        <TripDetailsPanel tripData={selectedTrip} />
      </Box>

      <Box>
        <SeatSelectionGrid tripData={selectedTrip} onBookSeats={handleBookSeats} />
      </Box>
    </Box>
  );
};
