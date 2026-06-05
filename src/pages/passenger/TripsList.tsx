import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, CircularProgress, Typography, Stack, Container, Paper } from '@mui/material';
import EastIcon from '@mui/icons-material/East';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { fetchTrips } from '@/modules/trip/trip.service';
import { TripListCard } from '@/components/trips/TripListComponent';

export const TripsListPage = () => {
  const dispatch = useAppDispatch();
  const { tripListData, isInitialized, isLoading, isError, message } = useAppSelector(
    (state) => state.trip,
  );
  const [searchParams] = useSearchParams();

  const sourceId = searchParams.get('sourceId') || '';
  const destinationId = searchParams.get('destinationId') || '';
  const departureDate = searchParams.get('departureDate') || '';

  const tripCount = tripListData?.trips?.length || 0;
  const sourceName = tripListData?.metadata?.sourceName || 'Unknown Origin';
  const destinationName = tripListData?.metadata?.destinationName || 'Unknown Destination';

  useEffect(() => {
    dispatch(fetchTrips({ sourceId, destinationId, departureDate }));
  }, [dispatch, sourceId, destinationId, departureDate, isInitialized]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return <>{message}</>;
  }
  if (isInitialized && (!tripListData?.trips || tripListData.trips.length === 0)) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No trips found for this route. Try adjusting your search.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 6 }, py: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.5, md: 2.5 },
          mb: 3,
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          display: 'flex',
          position: 'sticky',
          top: 16,
          zIndex: 10,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800 }}>
            {sourceName}
          </Typography>

          <EastIcon color="primary" sx={{ fontSize: 28, opacity: 0.8 }} />

          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800 }}>
            {destinationName}
          </Typography>
        </Stack>

        <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 600 }}>
          {tripCount} {tripCount === 1 ? 'trip' : 'trips'} available
        </Typography>
      </Paper>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          mx: 'auto',
        }}
      >
        {tripListData?.trips.map((trip) => (
          <TripListCard key={trip.id} trip={trip} metadata={tripListData.metadata} />
        ))}
      </Box>
    </Container>
  );
};
