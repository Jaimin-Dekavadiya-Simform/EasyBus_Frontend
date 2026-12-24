import { Card, CardContent, Typography, Button, Stack, Box, Divider, Chip } from '@mui/material';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import { TripListItem } from '@/modules/trip/trip.types';
import { calculatePrice, resolveFareMultiplier } from '@/modules/trip/trip.utils';
import { useNavigate } from 'react-router-dom';

export const TripListCard = ({
  trip,
  metadata,
}: {
  trip: TripListItem;
  metadata: { sourceId: string; destinationId: string };
}) => {
  const {
    label,
    departureTime,
    baseFare,
    calculatedDistance,
    calculatedTravelTime,
    totalAvailableSeats,
    fareMultipliers,
    status,
    SrcTravelTimeFromOrigin_Min,
    DstTravelTimeFromOrigin_Min,
  } = trip;
  const navigate = useNavigate();
  const sourceDepartureTime = new Date(departureTime);
  sourceDepartureTime.setMinutes(sourceDepartureTime.getMinutes() + SrcTravelTimeFromOrigin_Min);

  const destinationArrivalTime = new Date(departureTime);
  destinationArrivalTime.setMinutes(
    destinationArrivalTime.getMinutes() + DstTravelTimeFromOrigin_Min,
  );

  const formatTime = (isoString: string | Date): string => {
    return new Date(isoString).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  const handleClick = () => {
    navigate(
      `/trips/seat-selection?tripId=${trip.id}&sourceId=${metadata.sourceId}&destinationId=${metadata.destinationId}`,
    );
  };
  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Card
      elevation={1}
      sx={{
        borderRadius: 2,
        transition: 'box-shadow 0.3s ease-in-out',
        '&:hover': {
          boxShadow: 4,
        },
        mb: 1,
      }}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          sx={{ justifyContent: 'space-between' }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" sx={{ fontSize: 25, color: 'text.primary', mb: 1 }}>
              {label}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mb: 1.5, maxWidth: { xs: '100%', sm: 350 }, alignItems: 'center' }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, minWidth: 70 }}>
                {formatTime(sourceDepartureTime)}
              </Typography>

              <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', mx: 1.5 }}>
                <Divider
                  sx={{ flexGrow: 1, borderBottomStyle: 'dashed', borderColor: 'text.disabled' }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mx: 1, fontWeight: 600, whiteSpace: 'nowrap' }}
                >
                  {formatDuration(calculatedTravelTime)}
                </Typography>
                <Divider
                  sx={{ flexGrow: 1, borderBottomStyle: 'dashed', borderColor: 'text.disabled' }}
                />
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 700, minWidth: 70, textAlign: 'right' }}>
                {formatTime(destinationArrivalTime)}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                <DirectionsBusIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  {totalAvailableSeats} Seats
                </Typography>
              </Stack>
              <Chip
                label={status}
                size="small"
                color="success"
                variant="outlined"
                sx={{ height: 22, fontSize: '0.75rem', fontWeight: 600 }}
              />
            </Stack>
          </Box>

          <Divider flexItem orientation="vertical" sx={{ display: { xs: 'none', sm: 'block' } }} />
          <Divider
            flexItem
            orientation="horizontal"
            sx={{ display: { xs: 'block', sm: 'none' }, width: '100%' }}
          />

          <Box
            sx={{
              minWidth: 160,
              textAlign: { xs: 'left', sm: 'right' },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}
            >
              Starting from
            </Typography>

            <Typography variant="h5" color="primary" sx={{ fontWeight: 800 }}>
              {calculatePrice('SEAT', { fareMultipliers, baseFare, calculatedDistance })}
            </Typography>

            {resolveFareMultiplier(fareMultipliers, 'SLEEPER') >
              resolveFareMultiplier(fareMultipliers, 'SEAT') && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                Sleeper:{' '}
                <Box component="span" sx={{ fontWeight: 600 }}>
                  {calculatePrice('SLEEPER', { fareMultipliers, baseFare, calculatedDistance })}
                </Box>
              </Typography>
            )}

            <Button
              variant="contained"
              color="primary"
              fullWidth
              disableElevation
              onClick={handleClick}
              sx={{
                mt: 1.5,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '0.95rem',
              }}
            >
              Select Seats
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};
