import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Stack
} from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import dayjs from 'dayjs';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { from, to, date: initialDateStr, numberOfTravellers } = location.state;

  // ---------- date-carousel state ----------
  const [windowStart, setWindowStart] = useState(dayjs(initialDateStr));
  const [idx, setIdx] = useState(0);

  const makeDays = () => [...Array(7).keys()].map((i) => windowStart.add(i, 'day'));
  const [days, setDays] = useState(makeDays());

  useEffect(() => setDays(makeDays()), [windowStart]);

  const selectedDate = windowStart.add(idx, 'day');
  // -----------------------------------------

  const [flights, setFlights] = useState([]);

  const fmt = (d) => dayjs(d).format('YYYY-MM-DD');

  const fetchFlights = async () => {
    const query = `http://localhost:5000/api/flights?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${fmt(selectedDate)}`;
    try {
      const res = await fetch(query);
      const data = await res.json();
      setFlights(data);
    } catch (err) {
      console.error('Error fetching flights:', err);
    }
  };

  useEffect(() => { fetchFlights(); }, [selectedDate]);

  const slide = (dir) => {
    if (dir === 1) {
      if (idx < 6) setIdx(idx + 1);
      else setWindowStart(windowStart.add(1, 'day'));
    } else {
      if (idx > 0) setIdx(idx - 1);
      else setWindowStart(windowStart.subtract(1, 'day'));
    }
  };

  const handleBookFlight = (flight) => {
    navigate('/traveller-details', {
      state: {
        flight,
        ...numberOfTravellers // spread travellers info: adults, children, infants
      }
    });
  };

  return (
    <Box p={4} paddingTop={9}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Flights from {from} to {to} on {fmt(selectedDate)}
      </Typography>

      {/* Date Carousel */}
      <Stack direction="row" spacing={1} alignItems="center" mb={3}>
        <IconButton size="small" onClick={() => slide(-1)}>
          <ChevronLeft />
        </IconButton>

        {days.map((d, i) => (
          <Button
            key={i}
            variant={i === idx ? 'contained' : 'outlined'}
            onClick={() => setIdx(i)}
            sx={{ minWidth: 100, textTransform: 'none' }}
          >
            {d.format('ddd, MMM DD')}
          </Button>
        ))}

        <IconButton size="small" onClick={() => slide(1)}>
          <ChevronRight />
        </IconButton>
      </Stack>

      {/* Flight Cards */}
      {flights.length === 0 ? (
        <Typography variant="h6" color="text.secondary">
          No flights found for the selected route and date.
        </Typography>
      ) : (
        flights.map((flight, index) => (
          <Paper
            key={index}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              mb: 2,
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              boxShadow: '0px 4px 8px rgba(0,0,0,0.05)',
              backgroundColor: '#fff',
            }}
          >
            <Box display="flex" alignItems="center" gap={2}>
              <Box
                component="img"
                src="/plane.jpg"
                alt={flight.airline}
                sx={{ width: 80, height: 80 }}
              />
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {flight.airline}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {flight.flightNumber}
                </Typography>
              </Box>
            </Box>

            <Box textAlign="center" flex={1}>
              <Typography variant="h6" fontWeight="bold">
                {flight.departureTime} ➡ {flight.arrivalTime}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {flight.from} ➔ {flight.to} | {flight.stops} Stop(s)
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Duration: {flight.duration}
              </Typography>
            </Box>

            <Box textAlign="right">
              <Typography variant="h5" fontWeight="bold" color="green">
                ₹{flight.price}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 1, borderRadius: '20px', textTransform: 'none' }}
                onClick={() => handleBookFlight(flight)}
              >
                Book Now
              </Button>
            </Box>
          </Paper>
        ))
      )}
    </Box>
  );
};

export default SearchResultsPage;
