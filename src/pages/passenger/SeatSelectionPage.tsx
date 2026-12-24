import { SeatSelectionGrid } from '@/components/trips/SeatLayout';
import { TripDetailsPanel } from '@/components/trips/TripDetailPanel';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { UserRoles } from '@/modules/auth/auth.types';
import {
  clearConflictMessage,
  pruneUnavailableSeats,
  setCheckoutTrip,
  toggleCheckoutSeat,
} from '@/modules/booking/booking.slice';
import { fetchTripById } from '@/modules/trip/trip.service';
import { Alert, Box, Button, CircularProgress, LinearProgress } from '@mui/material';
import { useCallback, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const SeatSelectionPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const sourceId = params.get('sourceId') || '';
  const destinationId = params.get('destinationId') || '';
  const tripId = params.get('tripId') || '';
  const dispatch = useAppDispatch();
  const { selectedTrip, isLoading, message, isError } = useAppSelector((state) => state.trip);
  const user = useAppSelector((state) => state.auth.user);
  const { checkout, conflictMessage } = useAppSelector((state) => state.booking);

  const loadTrip = useCallback(() => {
    dispatch(fetchTripById({ tripId, sourceId, destinationId }));
  }, [dispatch, tripId, sourceId, destinationId]);

  useEffect(() => {
    // Keeps the picked seats when returning to the same trip and leg, clears them otherwise.
    dispatch(setCheckoutTrip({ tripId, sourceId, destinationId }));
    loadTrip();
  }, [dispatch, loadTrip, tripId, sourceId, destinationId]);

  const tripMatches =
    !!selectedTrip &&
    selectedTrip.id === tripId &&
    selectedTrip.sourceId === sourceId &&
    selectedTrip.destinationId === destinationId;

  // Every time fresh details arrive, drop picked seats that have been taken in the meantime.
  useEffect(() => {
    if (tripMatches && selectedTrip) {
      dispatch(pruneUnavailableSeats(selectedTrip.metrics.mergedJourneyBitmask));
    }
  }, [dispatch, tripMatches, selectedTrip]);

  const handleBookSeats = () => {
    navigate('/trips/checkout');
  };

  if (!tripMatches && isLoading) {
    return (
      <Box
        sx={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}
      >
        <CircularProgress />
      </Box>
    );
  }
  if (isError && !tripMatches) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={loadTrip}>
            Retry
          </Button>
        }
      >
        {message || 'Failed to load trip details'}
      </Alert>
    );
  }
  if (!selectedTrip || !tripMatches) {
    return <Alert severity="warning">Trip not found</Alert>;
  }

  const selectedSeatIds = (checkout?.seats ?? []).map((seat) => seat.id);

  return (
    <Box sx={{ width: '100%' }}>
      {isLoading && <LinearProgress sx={{ mb: 1 }} />}
      {isError && (
        <Alert
          severity="error"
          sx={{ mb: 1 }}
          action={
            <Button color="inherit" size="small" onClick={loadTrip}>
              Retry
            </Button>
          }
        >
          {message || 'Failed to refresh seat availability'}
        </Alert>
      )}
      {conflictMessage && (
        <Alert severity="warning" sx={{ mb: 1 }} onClose={() => dispatch(clearConflictMessage())}>
          {conflictMessage}
        </Alert>
      )}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '6fr 6fr' },
          gap: 1,
          alignItems: 'stretch',
          width: '100%',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <TripDetailsPanel tripData={selectedTrip} />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <SeatSelectionGrid
            tripData={selectedTrip}
            selectedSeatIds={selectedSeatIds}
            onToggleSeat={(seat) => dispatch(toggleCheckoutSeat(seat))}
            canBook={user?.role === UserRoles.PASSENGER}
            onBookSeats={handleBookSeats}
          />
        </Box>
      </Box>
    </Box>
  );
};
