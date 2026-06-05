import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Stack,
  Autocomplete,
  TextField,
  Paper,
  Container,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { fetchStops } from '@/modules/stops/stops.service';
import { Stop } from '@/modules/stops/stops.types';

export const SearchTripsPage = () => {
  const dispatch = useAppDispatch();
  const { stops, isLoading, isInitialized, isError, message } = useAppSelector(
    (state) => state.stop,
  );
  const navigate = useNavigate();

  const [source, setSource] = useState<Stop | null>(null);
  const [destination, setDestination] = useState<Stop | null>(null);
  const [departureDate, setDepartureDate] = useState<Dayjs | null>(dayjs());

  useEffect(() => {
    if (!isInitialized) {
      dispatch(fetchStops());
    }
  }, [dispatch, isInitialized]);

  const handleSearch = async () => {
    if (source && destination && departureDate) {
      navigate(
        `/trips/list?sourceId=${source.id}&destinationId=${destination.id}&departureDate=${departureDate.toISOString()}`,
      );
    }
  };

  if (isLoading && stops.length === 0) {
    return (
      <Box
        sx={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}
      >
        <Typography color="error" variant="h6">
          Failed to load stops: {message}
        </Typography>
      </Box>
    );
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minHeight: '85vh',
        py: 4,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.04)',
        }}
      >
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 1 }}>
            Where to?
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Select your route and travel date to find available buses.
          </Typography>
        </Box>

        <Stack spacing={3}>
          <Autocomplete
            options={stops}
            getOptionLabel={(option) => option.name}
            value={source}
            onChange={(_, newValue) => setSource(newValue)}
            getOptionDisabled={(option) => option.id === destination?.id}
            renderInput={(params) => <TextField {...params} label="Leaving from" />}
          />

          <Autocomplete
            options={stops}
            getOptionLabel={(option) => option.name}
            value={destination}
            onChange={(_, newValue) => setDestination(newValue)}
            getOptionDisabled={(option) => option.id === source?.id}
            renderInput={(params) => <TextField {...params} label="Going to" />}
          />

          <DatePicker
            label="Date of journey"
            value={departureDate}
            onChange={(newValue) => setDepartureDate(newValue)}
            minDate={dayjs()}
            sx={{ width: '100%' }}
          />

          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<SearchIcon />}
            onClick={handleSearch}
            disabled={!source || !destination || !departureDate}
            sx={{
              mt: 2,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: '1.05rem',
              textTransform: 'none',
            }}
          >
            Search Buses
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};
