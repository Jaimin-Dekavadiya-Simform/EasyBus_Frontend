import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { createBooking } from '@/modules/booking/booking.service';
import {
  clearCheckout,
  clearCreateError,
  removeSeats,
  setConflictMessage,
  setPassengers,
} from '@/modules/booking/booking.slice';
import {
  PassengersFormInput,
  PassengersFormOutput,
  passengersFormSchema,
} from '@/modules/booking/booking.validation';
import { fetchTripById } from '@/modules/trip/trip.service';
import {
  calculateSeatFare,
  formatInr,
  getBoardingTime,
  getLegDistanceKm,
} from '@/modules/trip/trip.utils';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  MenuItem,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { Control, Controller, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const STEPS = ['Passenger details', 'Review'];
const formatDateTime = (date: Date) =>
  date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { checkout, createStatus, createError } = useAppSelector((state) => state.booking);
  const {
    selectedTrip,
    isLoading: isTripLoading,
    isError: isTripError,
    message: tripMessage,
  } = useAppSelector((state) => state.trip);
  const [activeStep, setActiveStep] = useState(0);

  const tripMatches =
    !!checkout &&
    !!selectedTrip &&
    selectedTrip.id === checkout.tripId &&
    selectedTrip.sourceId === checkout.sourceId &&
    selectedTrip.destinationId === checkout.destinationId;

  const loadTrip = () => {
    if (!checkout) return;
    dispatch(
      fetchTripById({
        tripId: checkout.tripId,
        sourceId: checkout.sourceId,
        destinationId: checkout.destinationId,
      }),
    );
  };

  useEffect(() => {
    if (checkout && !tripMatches && !isTripLoading && !isTripError) {
      dispatch(
        fetchTripById({
          tripId: checkout.tripId,
          sourceId: checkout.sourceId,
          destinationId: checkout.destinationId,
        }),
      );
    }
    // Fetch once per checkout identity; the trip slice has a single shared loading flag.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkout?.tripId, checkout?.sourceId, checkout?.destinationId]);

  useEffect(() => {
    dispatch(clearCreateError());
  }, [dispatch]);

  const seats = useMemo(() => checkout?.seats ?? [], [checkout?.seats]);

  const { control, handleSubmit } = useForm<PassengersFormInput, unknown, PassengersFormOutput>({
    resolver: zodResolver(passengersFormSchema),
    defaultValues: {
      passengers: seats.map((seat) => {
        const saved = checkout?.passengers.find((p) => p.seatId === seat.id);
        return {
          seatId: seat.id,
          name: saved?.name ?? '',
          age: saved?.age ?? '',
          gender: saved?.gender,
        };
      }),
    },
  });
  const { fields } = useFieldArray({ control, name: 'passengers' });

  if (!checkout || seats.length === 0) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/trips/search')}>
              Search trips
            </Button>
          }
        >
          No seats selected. Pick your seats on a trip first.
        </Alert>
      </Box>
    );
  }

  const goToSeatSelection = () =>
    navigate(
      `/trips/seat-selection?tripId=${checkout.tripId}&sourceId=${checkout.sourceId}&destinationId=${checkout.destinationId}`,
    );

  if (!tripMatches || !selectedTrip) {
    if (isTripError) {
      return (
        <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={loadTrip}>
                Retry
              </Button>
            }
          >
            {tripMessage || 'Failed to load trip details'}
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

  const distanceKm = getLegDistanceKm(selectedTrip, checkout.sourceId, checkout.destinationId);
  const priceOf = (seatType: string) =>
    calculateSeatFare({
      distanceKm,
      baseFare: selectedTrip.baseFare,
      fareMultipliers: selectedTrip.fareMultipliers,
      seatType,
    });
  const lines = checkout.passengers.map((passenger) => {
    const seat = seats.find((s) => s.id === passenger.seatId);
    return { passenger, seat, price: priceOf(seat?.type ?? 'SEAT') };
  });
  const totalFare = Math.round(lines.reduce((sum, line) => sum + line.price, 0) * 100) / 100;
  const stops = selectedTrip.route.routeStops;
  const sourceStop = stops.find((s) => s.stopId === checkout.sourceId);
  const destinationStop = stops.find((s) => s.stopId === checkout.destinationId);
  const boardingTime = getBoardingTime(selectedTrip, checkout.sourceId);
  const dropTime = getBoardingTime(selectedTrip, checkout.destinationId);

  const onDetailsSubmit: SubmitHandler<PassengersFormOutput> = (values) => {
    dispatch(setPassengers(values.passengers));
    setActiveStep(1);
  };

  const handleConfirm = async () => {
    if (createStatus === 'loading') return;
    const result = await dispatch(
      createBooking({
        payload: {
          tripId: checkout.tripId,
          sourceId: checkout.sourceId,
          destinationId: checkout.destinationId,
          passengers: checkout.passengers,
        },
        // A new key per click: a retry after an error is a deliberate new attempt.
        idempotencyKey: crypto.randomUUID(),
      }),
    );
    if (createBooking.fulfilled.match(result)) {
      navigate(`/bookings/${result.payload.data.id}`, { replace: true });
      dispatch(clearCheckout());
      return;
    }
    const error = createBooking.rejected.match(result) ? result.payload : undefined;
    if (error?.status === 409 && error.conflictingSeatIds) {
      const labels = error.conflictingSeatIds.map(
        (id) => seats.find((seat) => seat.id === id)?.label ?? id,
      );
      dispatch(removeSeats(error.conflictingSeatIds));
      dispatch(
        setConflictMessage(
          `Seat(s) ${labels.join(', ')} were just booked by someone else. Please choose again.`,
        ),
      );
      goToSeatSelection();
    }
  };

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', width: '100%', p: { xs: 0.5, sm: 2 } }}>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
        Checkout
      </Typography>
      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <Box component="form" noValidate onSubmit={handleSubmit(onDetailsSubmit)}>
          <Stack spacing={2}>
            {fields.map((field, index) => {
              const seat = seats.find((s) => s.id === field.seatId);
              return (
                <Card key={field.id} variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                      Seat {seat?.label ?? field.seatId}
                    </Typography>
                    <PassengerFields control={control} index={index} />
                  </CardContent>
                </Card>
              );
            })}
            <Stack
              direction={{ xs: 'column-reverse', sm: 'row' }}
              spacing={1.5}
              sx={{ justifyContent: 'space-between' }}
            >
              <Button
                variant="outlined"
                onClick={goToSeatSelection}
                sx={{ width: { xs: '100%', sm: 'auto' } }}
              >
                Change seats
              </Button>
              <Button type="submit" variant="contained" sx={{ width: { xs: '100%', sm: 'auto' } }}>
                Review booking
              </Button>
            </Stack>
          </Stack>
        </Box>
      )}

      {activeStep === 1 && (
        <Stack spacing={2}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {selectedTrip.label}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedTrip.organization?.name}
              </Typography>
              <Divider sx={{ my: 1.5 }} />
              <Stack spacing={1}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Boarding
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {sourceStop?.stop.name} · {formatDateTime(boardingTime)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Drop-off
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {destinationStop?.stop.name} · {formatDateTime(dropTime)}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                Seats and passengers
              </Typography>
              <Stack divider={<Divider flexItem />} spacing={1}>
                {lines.map(({ passenger, seat, price }) => (
                  <Stack
                    key={passenger.seatId}
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 600, wordBreak: 'break-word' }}>
                        {seat?.label ?? passenger.seatId} · {passenger.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {seat?.type === 'SLEEPER' ? 'Sleeper' : 'Seat'} · Age {passenger.age}
                        {passenger.gender ? ` · ${passenger.gender.toLowerCase()}` : ''}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {formatInr(price)}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Divider sx={{ my: 1.5 }} />
              <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Total fare
                </Typography>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
                  {formatInr(totalFare)}
                </Typography>
              </Stack>
            </CardContent>
          </Card>

          {createStatus === 'failed' && createError && createError.status !== 409 && (
            <Alert severity="error">{createError.message}</Alert>
          )}

          <Stack
            direction={{ xs: 'column-reverse', sm: 'row' }}
            spacing={1.5}
            sx={{ justifyContent: 'space-between' }}
          >
            <Button
              variant="outlined"
              disabled={createStatus === 'loading'}
              onClick={() => setActiveStep(0)}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              disabled={createStatus === 'loading'}
              onClick={handleConfirm}
              startIcon={
                createStatus === 'loading' ? <CircularProgress size={18} color="inherit" /> : null
              }
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {createStatus === 'loading' ? 'Confirming…' : 'Confirm booking'}
            </Button>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            The final fare is calculated by the server when you confirm.
          </Typography>
        </Stack>
      )}
    </Box>
  );
};

const PassengerFields = ({
  control,
  index,
}: {
  control: Control<PassengersFormInput, unknown, PassengersFormOutput>;
  index: number;
}) => (
  <Stack spacing={2}>
    <Controller
      name={`passengers.${index}.name`}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label="Passenger name"
          fullWidth
          size="small"
          autoComplete="off"
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <Controller
        name={`passengers.${index}.age`}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            value={field.value ?? ''}
            label="Age"
            type="number"
            fullWidth
            size="small"
            slotProps={{ htmlInput: { min: 1, max: 120 } }}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name={`passengers.${index}.gender`}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            value={field.value ?? ''}
            onChange={(e) => field.onChange(e.target.value === '' ? undefined : e.target.value)}
            label="Gender (optional)"
            select
            fullWidth
            size="small"
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          >
            <MenuItem value="">Not specified</MenuItem>
            <MenuItem value="MALE">Male</MenuItem>
            <MenuItem value="FEMALE">Female</MenuItem>
            <MenuItem value="OTHER">Other</MenuItem>
          </TextField>
        )}
      />
    </Stack>
  </Stack>
);
