// components/BookingConfirmation.jsx
import React from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';

const BookingConfirmation = () => {
  const { state } = useLocation();
  const { booking } = state;
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        Booking Confirmed!
      </Typography>
      <Paper elevation={3} sx={{ p: 3, maxWidth: 600, mx: 'auto', mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Booking Reference: {booking._id}
        </Typography>
        {/* Display booking details */}
      </Paper>
      <Button 
        variant="contained" 
        onClick={() => navigate('/profile')}
      >
        View My Bookings
      </Button>
    </Box>
  );
};

export default BookingConfirmation;