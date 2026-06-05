import React, { useMemo } from 'react';
import { Box, Card, CardContent, Typography, Stack, Divider, Chip, Paper } from '@mui/material';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import ScheduleIcon from '@mui/icons-material/Schedule';
import RouteIcon from '@mui/icons-material/Route';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import { RouteStop, Trip } from '@/modules/trip/trip.types';

interface TripDetailsPanelProps {
  tripData: Trip;
}

const addMinutesToDate = (dateString: string, minutes: number) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return new Date();
  date.setMinutes(date.getMinutes() + minutes);
  return date;
};

const getFormattedDateTime = (date: Date) => {
  const time = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  const day = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);

  return { time, day };
};

export const TripDetailsPanel: React.FC<TripDetailsPanelProps> = ({ tripData }) => {
  const data = tripData;

  const journeyDetails = useMemo(() => {
    const startIndex = data.route.routeStops.findIndex(
      (rs: RouteStop) => rs.stopId === data.sourceId,
    );
    const endIndex = data.route.routeStops.findIndex(
      (rs: RouteStop) => rs.stopId === data.destinationId,
    );

    if (startIndex === -1 || endIndex === -1) return null;

    const relevantStops = data.route.routeStops.slice(startIndex, endIndex + 1);
    const sourceStop = relevantStops[0];
    const destStop = relevantStops[relevantStops.length - 1];

    const segmentDistance = destStop.distanceFromOrigin_Km - sourceStop.distanceFromOrigin_Km;
    const segmentDuration = destStop.travelTimeFromOrigin_Min - sourceStop.travelTimeFromOrigin_Min;
    const dynamicPrice = segmentDistance * data.baseFare;

    return {
      stops: relevantStops,
      distance: segmentDistance,
      durationHours: Math.floor(segmentDuration / 60),
      durationMinutes: segmentDuration % 60,
      price: dynamicPrice,
    };
  }, [data]);

  if (!journeyDetails) return <Typography variant="body1">Error loading route details.</Typography>;

  return (
    <Card
      elevation={0}
      sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, height: '100%' }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack
          sx={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
              {data.label}
            </Typography>
            <Stack sx={{ flexDirection: 'row', gap: 1, alignItems: 'center' }}>
              <DirectionsBusIcon fontSize="small" color="primary" />
              <Typography variant="subtitle1" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {data.organization.name} • {data.bus.label} ({data.bus.busClass})
              </Typography>
            </Stack>
          </Box>
          <Chip
            label={data.status}
            color={data.status === 'SCHEDULED' ? 'success' : 'default'}
            size="small"
            sx={{ fontWeight: 700, borderRadius: 3, height: 40, width: 120 }}
          />
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        <Box sx={{ position: 'relative', my: 4, ml: 2 }}>
          <Box
            sx={{
              position: 'absolute',
              left: '11px',
              top: '24px',
              bottom: '24px',
              width: '2px',
              bgcolor: 'grey.300',
            }}
          />

          {journeyDetails.stops.map((routeStop: RouteStop, index: number) => {
            const isFirst = index === 0;
            const isLast = index === journeyDetails.stops.length - 1;

            const { time, day } = getFormattedDateTime(
              addMinutesToDate(data.departureTime, routeStop.travelTimeFromOrigin_Min),
            );

            let dotColor = 'grey.400';
            if (isFirst) dotColor = 'primary.main';
            if (isLast) dotColor = 'error.main';

            return (
              <Stack
                key={routeStop.id}
                sx={{ flexDirection: 'row', gap: 3, position: 'relative', mb: isLast ? 0 : 3.5 }}
              >
                <Box
                  sx={{
                    width: isFirst || isLast ? '24px' : '16px',
                    height: isFirst || isLast ? '24px' : '16px',
                    borderRadius: '50%',
                    bgcolor: dotColor,
                    border: '4px solid white',
                    boxShadow: 1,
                    zIndex: 1,
                    ml: isFirst || isLast ? 0 : '4px',
                    mt: isFirst || isLast ? '2px' : '4px',
                  }}
                />

                <Box>
                  <Typography
                    variant={isFirst || isLast ? 'h6' : 'subtitle1'}
                    sx={{ fontWeight: 700, color: 'text.primary', mb: 0.25 }}
                  >
                    {routeStop.stop.name}
                  </Typography>

                  <Stack
                    sx={{ flexDirection: 'row', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 800,
                        color: isFirst ? 'primary.main' : isLast ? 'error.main' : 'text.primary',
                      }}
                    >
                      {time}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {day}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.disabled',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        ml: 0.5,
                      }}
                    >
                      • {isFirst ? 'Boarding' : isLast ? 'Drop-off' : 'Arrives'}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            );
          })}
        </Box>

        <Paper
          elevation={0}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
            gap: 3,
            p: 2.5,
            mt: 4,
            bgcolor: 'grey.50',
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'grey.200',
          }}
        >
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                mb: 0.5,
              }}
            >
              <ScheduleIcon fontSize="small" color="action" /> Duration
            </Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {journeyDetails.durationHours}h {journeyDetails.durationMinutes}m
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                mb: 0.5,
              }}
            >
              <RouteIcon fontSize="small" color="action" /> Distance
            </Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {journeyDetails.distance} km
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                mb: 0.5,
              }}
            >
              <AirlineSeatReclineNormalIcon fontSize="small" color="action" /> Seats
            </Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {data.metrics.totalAvailableSeats} Left
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
              Estimated Fare
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
              ₹{journeyDetails.price.toFixed(2)}
            </Typography>
          </Box>
        </Paper>
      </CardContent>
    </Card>
  );
};
