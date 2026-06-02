import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Stack,
  Autocomplete,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { fetchStops } from '@/modules/stops/stops.service';
import { Stop } from '@/modules/stops/stops.types';

export const SearchTripsPage = () => {
  const dispatch = useAppDispatch();
  const { stops, isLoading, isInitialized, isError, message } = useAppSelector(
    (state) => state.stop,
  );

  const [source, setSource] = useState<Stop | null>(null);
  const [destination, setDestination] = useState<Stop | null>(null);
  const [departureDate] = useState<string>('');

  // const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isInitialized) {
      dispatch(fetchStops());
    }
  }, [dispatch, isInitialized]);

  const handleSearch = () => {
    console.log('Searching trips for:', {
      sourceId: source?.id,
      destinationId: destination?.id,
      departureDate,
    });
  };

  if (isLoading && stops.length === 0) {
    return (
      <Box>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Typography color="error">Failed to load stops: {message}</Typography>;
  }

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4, p: 3, boxShadow: 1, borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>
        Search Trips
      </Typography>

      <Stack spacing={3} sx={{ mt: 3 }}>
        <Autocomplete
          options={stops}
          getOptionLabel={(option) => option.name}
          value={source}
          onChange={(_, newValue) => setSource(newValue)}
          getOptionDisabled={(option) => option.id === destination?.id}
          renderInput={(params) => <TextField {...params} label="Source Stop" />}
        />

        <Autocomplete
          options={stops}
          getOptionLabel={(option) => option.name}
          value={destination}
          onChange={(_, newValue) => setDestination(newValue)}
          getOptionDisabled={(option) => option.id === source?.id}
          renderInput={(params) => <TextField {...params} label="Destination Stop" />}
        />

        <DatePicker label="Basic date picker" />

        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSearch}
          disabled={!source || !destination || !departureDate}
        >
          Find Trips
        </Button>
      </Stack>
    </Box>
  );
};
