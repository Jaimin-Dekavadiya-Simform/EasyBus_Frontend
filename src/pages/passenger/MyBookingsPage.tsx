import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { cancelBooking, fetchMyBookings } from '@/modules/booking/booking.service';
import { Booking } from '@/modules/booking/booking.types';
import { formatInr } from '@/modules/trip/trip.utils';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PAGE_SIZE = 20;
const formatDateTime = (value: string) =>
  new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export const MyBookingsPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { myBookings, listStatus, listError, cancelStatusById } = useAppSelector(
    (state) => state.booking,
  );
  const [toCancel, setToCancel] = useState<Booking | null>(null);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    dispatch(fetchMyBookings({ page: 1, limit: PAGE_SIZE }));
  }, [dispatch]);

  const isCancelling = toCancel ? cancelStatusById[toCancel.id] === 'loading' : false;
  const isFirstLoad = listStatus === 'loading' && myBookings.items.length === 0;
  const hasMore = myBookings.items.length < myBookings.total;

  const confirmCancel = async () => {
    if (!toCancel) return;
    const pnr = toCancel.pnr;
    const result = await dispatch(cancelBooking(toCancel.id));
    setToCancel(null);
    if (cancelBooking.fulfilled.match(result)) {
      setSnackbar({ message: `Booking ${pnr} cancelled`, severity: 'success' });
    } else {
      setSnackbar({
        message: (result.payload as string | undefined) || 'Failed to cancel booking',
        severity: 'error',
      });
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', width: '100%', p: { xs: 0.5, sm: 2 } }}>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
        My Bookings
      </Typography>

      {isFirstLoad && (
        <Stack spacing={2}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={140} />
          ))}
        </Stack>
      )}

      {listStatus === 'failed' && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() =>
                dispatch(
                  fetchMyBookings({
                    page: myBookings.items.length === 0 ? 1 : myBookings.page + 1,
                    limit: PAGE_SIZE,
                  }),
                )
              }
            >
              Retry
            </Button>
          }
        >
          {listError || 'Failed to load bookings'}
        </Alert>
      )}

      {listStatus === 'succeeded' && myBookings.items.length === 0 && (
        <Card variant="outlined">
          <CardContent sx={{ textAlign: 'center', py: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              No bookings yet
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Your confirmed and cancelled bookings will show up here.
            </Typography>
            <Button variant="contained" onClick={() => navigate('/trips/search')}>
              Search trips
            </Button>
          </CardContent>
        </Card>
      )}

      <Stack spacing={2}>
        {myBookings.items.map((booking) => (
          <Card key={booking.id} variant="outlined">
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
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontFamily: 'monospace',
                    letterSpacing: 2,
                    wordBreak: 'break-all',
                  }}
                >
                  PNR {booking.pnr}
                </Typography>
                <Chip
                  size="small"
                  label={booking.status}
                  color={booking.status === 'CONFIRMED' ? 'success' : 'default'}
                />
              </Stack>
              <Typography sx={{ fontWeight: 600, mt: 1, wordBreak: 'break-word' }}>
                {booking.trip.label}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {booking.fromStop.name} → {booking.toStop.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Departs {formatDateTime(booking.trip.departureTime)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Seats: {booking.passengers.map((p) => p.seatLabel).join(', ')}
              </Typography>
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mt: 1.5,
                  flexWrap: 'wrap',
                  rowGap: 1,
                }}
              >
                <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
                  {formatInr(booking.totalFare)}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => navigate(`/bookings/${booking.id}`)}
                  >
                    Details
                  </Button>
                  {booking.status === 'CONFIRMED' && (
                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      onClick={() => setToCancel(booking)}
                    >
                      Cancel
                    </Button>
                  )}
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      {hasMore && listStatus !== 'failed' && (
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Button
            variant="outlined"
            disabled={listStatus === 'loading'}
            onClick={() =>
              dispatch(fetchMyBookings({ page: myBookings.page + 1, limit: PAGE_SIZE }))
            }
          >
            {listStatus === 'loading' ? 'Loading…' : 'Load more'}
          </Button>
        </Box>
      )}

      <Dialog
        open={!!toCancel}
        onClose={() => !isCancelling && setToCancel(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Cancel booking?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Cancel booking PNR {toCancel?.pnr}? This cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToCancel(null)} disabled={isCancelling}>
            Keep booking
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={confirmCancel}
            disabled={isCancelling}
            startIcon={isCancelling ? <CircularProgress size={16} color="inherit" /> : null}
          >
            Cancel booking
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={5000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {snackbar ? (
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar(null)}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
};
