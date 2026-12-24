import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { fetchBookingById } from '@/modules/booking/booking.service';
import { formatInr } from '@/modules/trip/trip.utils';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const formatDateTime = (value: string) =>
  new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export const BookingConfirmationPage = () => {
  const { id = '' } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentBooking, detailStatus, detailError } = useAppSelector((state) => state.booking);
  const hasBooking = currentBooking?.id === id;

  useEffect(() => {
    if (!hasBooking) dispatch(fetchBookingById(id));
  }, [dispatch, id, hasBooking]);

  if (!hasBooking) {
    if (detailStatus === 'failed') {
      const notFound = detailError?.status === 404;
      return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
          <Alert
            severity={notFound ? 'warning' : 'error'}
            action={
              <Stack direction="row" spacing={1}>
                {!notFound && (
                  <Button
                    color="inherit"
                    size="small"
                    onClick={() => dispatch(fetchBookingById(id))}
                  >
                    Retry
                  </Button>
                )}
                <Button color="inherit" size="small" onClick={() => navigate('/bookings')}>
                  My bookings
                </Button>
              </Stack>
            }
          >
            {notFound ? 'Booking not found' : detailError?.message || 'Failed to load booking'}
          </Alert>
        </Box>
      );
    }
    return (
      <Box
        sx={{ display: 'flex', minHeight: '60vh', alignItems: 'center', justifyContent: 'center' }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const booking = currentBooking;
  const cancelled = booking.status === 'CANCELLED';

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', width: '100%', p: { xs: 0.5, sm: 2 } }}>
      <Card variant="outlined">
        <CardContent>
          <Stack
            direction="row"
            spacing={1}
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              rowGap: 1,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {cancelled ? 'Booking cancelled' : 'Booking confirmed'}
            </Typography>
            <Chip size="small" label={booking.status} color={cancelled ? 'default' : 'success'} />
          </Stack>

          <Box sx={{ textAlign: 'center', my: 3 }}>
            <Typography variant="caption" color="text.secondary">
              PNR
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                letterSpacing: 4,
                fontFamily: 'monospace',
                wordBreak: 'break-all',
              }}
            >
              {booking.pnr}
            </Typography>
          </Box>

          <Divider sx={{ mb: 2 }} />
          <Typography sx={{ fontWeight: 700 }}>{booking.trip.label}</Typography>
          <Typography variant="body2" color="text.secondary">
            {booking.fromStop.name} → {booking.toStop.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Trip departs {formatDateTime(booking.trip.departureTime)}
          </Typography>

          <Stack divider={<Divider flexItem />} spacing={1}>
            {booking.passengers.map((passenger) => (
              <Stack
                key={passenger.id}
                direction="row"
                spacing={1}
                sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, wordBreak: 'break-word' }}>
                    {passenger.seatLabel} · {passenger.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {passenger.seatType === 'SLEEPER' ? 'Sleeper' : 'Seat'} · Age {passenger.age}
                  </Typography>
                </Box>
                <Typography sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatInr(passenger.price)}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Total fare
            </Typography>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
              {formatInr(booking.totalFare)}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
        <Button variant="contained" onClick={() => navigate('/bookings')}>
          My bookings
        </Button>
        <Button variant="outlined" onClick={() => navigate('/trips/search')}>
          Search trips
        </Button>
      </Stack>
    </Box>
  );
};
