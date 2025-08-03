// components/ProfilePage.jsx
import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Avatar, Divider,
  Grid, Card, CardContent, List, ListItem,
  ListItemText, CircularProgress, Alert
} from '@mui/material';
import { Person } from '@mui/icons-material';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem('user'));
        setUser(userData);

        const response = await fetch(`http://localhost:5000/api/bookings?email=${userData?.email}`);
        if (!response.ok) {
          throw new Error('Failed to fetch bookings');
        }
        
        const data = await response.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, minHeight: '100vh', bgcolor: '#f9fafc',paddingTop:"80px" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
        My Profile
      </Typography>

      {user && (
        <Card sx={{ maxWidth: 600, mx: 'auto', mb: 4, p: 2, borderRadius: 3 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item>
                <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
                  <Person fontSize="large" />
                </Avatar>
              </Grid>
              <Grid item xs>
                <Typography variant="h6">{user.name}</Typography>
                <Typography variant="body2" color="text.secondary">{user.email}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      <Typography variant="h5" fontWeight="bold" mb={2} textAlign="center">
        Booking History
      </Typography>

      {bookings.length > 0 ? (
        <Grid container spacing={2} justifyContent="center">
          {bookings.map((booking, index) => (
            <Grid item xs={12} md={8} key={index}>
              <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {booking.flight?.airline} ({booking.flight?.flightNumber})
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography>Date: {booking.flight?.date}</Typography>
                <Typography>Route: {booking.flight?.from} ➔ {booking.flight?.to}</Typography>
                <Typography>Departure: {booking.flight?.departureTime}</Typography>
                <Typography>Arrival: {booking.flight?.arrivalTime}</Typography>
                <Typography>Travelers: {booking.travelers}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Booked At: {new Date(booking.bookedAt).toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography textAlign="center" mt={4} color="text.secondary">
          You have no bookings yet.
        </Typography>
      )}
    </Box>
  );
};

export default ProfilePage;