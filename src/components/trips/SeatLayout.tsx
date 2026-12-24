import React, { useState, useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
  Button,
  Tabs,
  Tab,
  Tooltip,
} from '@mui/material';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import SteeringWheelIcon from '@mui/icons-material/TripOrigin';
import ChairIcon from '@mui/icons-material/Chair';
import HotelIcon from '@mui/icons-material/Hotel';
import { Seat, Trip } from '@/modules/trip/trip.types';
import { calculateSeatFare, getLegDistanceKm } from '@/modules/trip/trip.utils';

interface SeatSelectionGridProps {
  tripData: Trip;
  selectedSeatIds: string[];
  onToggleSeat: (seat: Seat) => void;
  canBook: boolean;
  onBookSeats: () => void;
}

export const SeatSelectionGrid: React.FC<SeatSelectionGridProps> = ({
  tripData,
  selectedSeatIds,
  onToggleSeat,
  canBook,
  onBookSeats,
}) => {
  const data = tripData;
  const layout = data.bus.layout.config;
  const bitmask = data.metrics.mergedJourneyBitmask;
  const decks = layout.decks;

  const [activeDeck, setActiveDeck] = useState<string>('lower');

  const legDistanceKm = useMemo(
    () => getLegDistanceKm(data, data.sourceId, data.destinationId),
    [data],
  );
  const priceOf = (seat: Seat) =>
    calculateSeatFare({
      distanceKm: legDistanceKm,
      baseFare: data.baseFare,
      fareMultipliers: data.fareMultipliers,
      seatType: seat.type,
    });

  const allSeats = [...(decks.lower ?? []), ...(decks.upper ?? [])];
  const selectedSeats = allSeats.filter((seat) => selectedSeatIds.includes(seat.id));

  const handleSeatClick = (seat: Seat, isAvailable: boolean) => {
    if (!isAvailable) return;
    onToggleSeat(seat);
  };

  const handleDeckChange = (_event: React.SyntheticEvent, newValue: string) => {
    setActiveDeck(newValue);
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + priceOf(seat), 0);

  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {Object.keys(decks).length > 1 && (
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeDeck} onChange={handleDeckChange} variant="fullWidth">
            {Object.keys(decks).map((deckName) => (
              <Tab
                key={deckName}
                label={`${deckName.charAt(0).toUpperCase() + deckName.slice(1)} Deck`}
                value={deckName}
                sx={{ fontWeight: 600 }}
              />
            ))}
          </Tabs>
        </Box>
      )}

      <CardContent
        sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <Stack
          sx={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            mb: 4,
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Select Seats
          </Typography>
          <Stack sx={{ flexDirection: 'row', gap: 2, flexWrap: 'wrap' }}>
            <LegendItem color="background.paper" border="divider" label="Available" />
            <LegendItem
              color="primary.main"
              border="primary.main"
              label="Selected"
              textColor="grey.900"
            />
            <LegendItem
              color="grey.200"
              border="transparent"
              label="Booked"
              textColor="text.disabled"
            />
          </Stack>
        </Stack>

        <Box
          sx={{
            border: '2px solid',
            borderColor: 'grey.300',
            borderRadius: '16px',
            p: { xs: 2, sm: 3 },
            bgcolor: 'grey.50',
            width: 'fit-content',
            maxWidth: '100%',
            overflowX: 'auto',
            mb: 2,
          }}
        >
          <Box
            sx={{
              borderBottom: '2px dashed',
              borderColor: 'grey.400',
              mb: 3,
              pb: 1,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}
            >
              FRONT
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: `repeat(${layout.dimensions.columns}, 55px)`,
              gridAutoRows: '55px',
              gap: '8px',
            }}
          >
            {decks[activeDeck as keyof typeof decks]?.map((item: Seat) => {
              const isAvailable = bitmask[item.bitIndex!] === '1';
              const isSelected = selectedSeatIds.includes(item.id);

              const colSpan = item.colSpan || 1;
              const rowSpan = item.rowSpan || 1;
              const isSleeper = item.type === 'SLEEPER';

              const currentSeatPrice = priceOf(item);

              return (
                <Box
                  key={item.id}
                  sx={{
                    gridColumn: `${item.col + 1} / span ${colSpan}`,
                    gridRow: `${item.row + 1} / span ${rowSpan}`,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.type === 'DRIVER' && (
                    <Tooltip title="Driver">
                      <SteeringWheelIcon sx={{ color: 'grey.400', fontSize: 36 }} />
                    </Tooltip>
                  )}

                  {item.type === 'CONDUCTOR' && (
                    <Tooltip title="Conductor">
                      <ChairIcon sx={{ color: 'grey.400', fontSize: 32 }} />
                    </Tooltip>
                  )}

                  {item.type === 'DOOR' && (
                    <Tooltip title="Entry/Exit Door">
                      <MeetingRoomIcon sx={{ color: 'grey.400', fontSize: 36 }} />
                    </Tooltip>
                  )}

                  {['SEAT', 'SLEEPER'].includes(item.type) && (
                    <Tooltip
                      title={
                        isAvailable
                          ? `${isSleeper ? 'Sleeper' : 'Seat'} ${item.label} | ₹${currentSeatPrice.toFixed(2)}`
                          : `${isSleeper ? 'Sleeper' : 'Seat'} ${item.label} (Booked)`
                      }
                    >
                      <Button
                        onClick={() => handleSeatClick(item, isAvailable)}
                        disabled={!isAvailable}
                        variant="outlined"
                        sx={{
                          minWidth: 0,
                          width: '100%',
                          height: '100%',
                          p: 0,
                          borderRadius: 2,
                          borderStyle: 'solid',
                          borderWidth: '2px',
                          borderColor: isSelected
                            ? 'primary.main'
                            : isAvailable
                              ? 'grey.300'
                              : 'transparent',
                          bgcolor: isSelected
                            ? 'primary.main'
                            : isAvailable
                              ? 'background.paper'
                              : 'grey.200',
                          color: isSelected ? 'white' : isAvailable ? 'text.secondary' : 'grey.400',
                          '&:hover': {
                            borderWidth: '2px',
                            bgcolor: isSelected ? 'primary.dark' : 'grey.100',
                          },
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 0.5,
                        }}
                      >
                        {isSleeper ? (
                          <HotelIcon
                            fontSize="medium"
                            // ROTATE ICON IF SLEEPER SPANS VERTICALLY
                            sx={{ transform: rowSpan > 1 ? 'rotate(90deg)' : 'none' }}
                          />
                        ) : (
                          <ChairIcon fontSize="medium" />
                        )}
                        <Typography variant="caption" sx={{ fontWeight: 800, lineHeight: 1 }}>
                          {item.label}
                        </Typography>
                      </Button>
                    </Tooltip>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </CardContent>

      <Divider />

      <Box
        sx={{
          p: 2,
          bgcolor: 'background.paper',
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
        }}
      >
        <Stack
          sx={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {selectedSeats.length === 0
                ? 'No seats selected'
                : `${selectedSeats.length} Seat(s) Selected`}
            </Typography>
            <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 800 }}>
              ₹{totalPrice.toFixed(2)}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            size="large"
            disabled={!canBook || selectedSeats.length === 0}
            onClick={onBookSeats}
            sx={{ px: 4, py: 1.5, fontWeight: 800, borderRadius: 2 }}
          >
            Continue to Book
          </Button>
        </Stack>
        {!canBook && (
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
            Only passengers can book
          </Typography>
        )}
      </Box>
    </Card>
  );
};

const LegendItem = ({
  color,
  border,
  label,
  textColor = 'text.primary',
}: {
  color: string;
  border: string;
  label: string;
  textColor?: string;
}) => (
  <Stack sx={{ flexDirection: 'row', gap: 1, alignItems: 'center' }}>
    <Box
      sx={{
        width: 16,
        height: 16,
        bgcolor: color,
        border: '2px solid',
        borderColor: border,
        borderRadius: 0.5,
      }}
    />
    <Typography variant="caption" sx={{ color: textColor, fontWeight: 600 }}>
      {label}
    </Typography>
  </Stack>
);
