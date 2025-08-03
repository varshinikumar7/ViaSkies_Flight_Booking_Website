import React, { useState } from 'react';
import {
  Box,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  MenuItem,
  Button,
  Paper,
  InputAdornment,
  Typography,
  Grid,
  IconButton,
  Popover
} from '@mui/material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import dayjs from 'dayjs';
import jsPDF from 'jspdf';
import { useNavigate } from 'react-router-dom';

const cities = [
  'Chennai (MAA)', 'Delhi (DEL)', 'Mumbai (BOM)', 'Kolkata (CCU)', 'Bangalore (BLR)',
  'Hyderabad (HYD)', 'Ahmedabad (AMD)', 'Pune (PNQ)', 'Goa (GOI)', 'Jaipur (JAI)'
];

const HomePage = () => {
  const [tripType, setTripType] = useState('oneway');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureDate, setDepartureDate] = useState(dayjs());
  const [returnDate, setReturnDate] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [travelClass, setTravelClass] = useState('Economy');
  const [flightResults, setFlightResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const userDetails = JSON.parse(localStorage.getItem('user'));
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const totalTravelers = adults + children + infants;
  const navigate = useNavigate();

  const handleTripType = (_, value) => { if (value !== null) setTripType(value); };
  const handleSwap = () => { const temp = fromCity; setFromCity(toCity); setToCity(temp); };
  const handlePopoverOpen = (event) => setAnchorEl(event.currentTarget);
  const handlePopoverClose = () => setAnchorEl(null);

  const handleSearch = () => {
    if (!fromCity || !toCity || !departureDate) {
      alert('Please select From, To, and Date');
      return;
    }
 navigate('/search-results', {
  state: {
    from: fromCity,
    to: toCity,
    date: departureDate.format('YYYY-MM-DD'),
    numberOfTravellers: {
      adults,
      children,
      infants
    }
  }
});


  };

  const renderCounter = (label, value, setValue, note) => (
    <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
      <Box>
        <Typography fontWeight="bold">{label}</Typography>
        <Typography variant="body2" color="text.secondary">{note}</Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <IconButton disabled={value <= 0} onClick={() => setValue(value - 1)}><RemoveIcon /></IconButton>
        <Typography mx={1.5}>{value}</Typography>
        <IconButton onClick={() => setValue(value + 1)}><AddIcon /></IconButton>
      </Box>
    </Box>
  );

  const handleBookFlight = (flight) => {
    setSelectedFlight(flight);
    setDialogOpen(true);
  };

  const handleConfirmBooking = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          flightId: selectedFlight._id,
          totalTravelers,
          user: userDetails
        })
      });

      const result = await res.json();
      if (res.ok) {
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('✈ EverShine Ticket', 20, 20);
        doc.setFontSize(12);
        doc.text(`Name: ${userDetails.name}`, 20, 40);
        doc.text(`Email: ${userDetails.email}`, 20, 50);
        doc.text(`Flight: ${selectedFlight.airline} (${selectedFlight.flightNumber})`, 20, 60);
        doc.text(`Route: ${selectedFlight.from} ➔ ${selectedFlight.to}`, 20, 70);
        doc.text(`Departure: ${selectedFlight.departureTime}`, 20, 80);
        doc.text(`Arrival: ${selectedFlight.arrivalTime}`, 20, 90);
        doc.text(`Date: ${selectedFlight.date}`, 20, 100);
        doc.text(`Travelers: ${totalTravelers}`, 20, 110);
        doc.text(`Price: ₹${selectedFlight.price}`, 20, 120);
        doc.text('✅ Booking Confirmed', 20, 140);
        doc.save(`Ticket_${selectedFlight.flightNumber}.pdf`);
        alert('Flight booked successfully!');
      } else {
        alert(result.message || 'Booking failed');
      }
      setDialogOpen(false);
    } catch (err) {
      console.error(err);
      alert('Error booking flight');
    }
  };

  return (
    
    <Box sx={{ backgroundColor: '#FBF5EF' }} height={1150}>
    
    {/* Search Flights */}
    <Box
      sx={{
        backgroundImage: 'url(flight.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
       
      }}
    >
      <Box
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.88)',
          borderRadius: 4,
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width:'80vw'
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
          Search Flights ✈
        </Typography>

        <Box mb={2}>
          <ToggleButtonGroup value={tripType} exclusive onChange={handleTripType}>
            <ToggleButton value="oneway">ONE WAY</ToggleButton>
            <ToggleButton value="round">ROUND TRIP</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Grid container spacing={2} justifyContent="center">
         <Grid item xs={12} sm={6} md={3}>
  <Box sx={{ minWidth: 110 }}> {/* Adjust minWidth as needed */}
    <TextField
      select
      label="From"
      fullWidth
      value={fromCity}
      onChange={(e) => setFromCity(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FlightTakeoffIcon />
          </InputAdornment>
        )
      }}
    >
      {cities.map((city) => (
        <MenuItem key={city} value={city}>
          {city}
        </MenuItem>
      ))}
    </TextField>
  </Box>
</Grid>


          <Grid item xs={12} sm={1} textAlign="center">
            <Button onClick={handleSwap}><SwapHorizIcon /></Button>
          </Grid>

         <Grid item xs={12} sm={6} md={3}>
  <Box sx={{ minWidth: 110}}>
    <TextField
      select
      label="To"
      fullWidth
      value={toCity}
      onChange={(e) => setToCity(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FlightLandIcon />
          </InputAdornment>
        )
      }}
    >
      {cities.map((city) => (
        <MenuItem key={city} value={city}>
          {city}
        </MenuItem>
      ))}
    </TextField>
  </Box>
</Grid>

          <Grid item xs={12} sm={6} md={2.5}>
            <DatePicker label="Departure" value={departureDate} onChange={(newDate) => setDepartureDate(newDate)}
              slotProps={{ textField: { fullWidth: true, InputProps: { startAdornment: (<InputAdornment position="start"><CalendarMonthIcon /></InputAdornment>) } } }}
            />
          </Grid>

          {tripType === 'round' && (
            <Grid item xs={12} sm={6} md={2.5}>
              <DatePicker label="Return" value={returnDate} onChange={(newDate) => setReturnDate(newDate)}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>
          )}

          <Grid item xs={12} sm={6} md={2.5}>
            <TextField fullWidth label="Travelers & Class" readOnly
              value={`${totalTravelers} Adult${totalTravelers > 1 ? 's' : ''} - ${travelClass}`}
              InputProps={{ startAdornment: (<InputAdornment position="start"><PeopleAltIcon /></InputAdornment>) }}
              onClick={handlePopoverOpen}
            />
            <Popover open={open} anchorEl={anchorEl} onClose={handlePopoverClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
              <Box sx={{ p: 2, width: 280 }}>
                {renderCounter('Adults', adults, setAdults, 'Aged 12+ yrs')}
                {renderCounter('Children', children, setChildren, 'Aged 2-12 yrs')}
                {renderCounter('Infants', infants, setInfants, 'Below 2 yrs')}
                <Typography fontWeight="bold" mt={2} mb={1}>Travel Class</Typography>
                <ToggleButtonGroup value={travelClass} exclusive onChange={(e, val) => val && setTravelClass(val)} fullWidth>
                  <ToggleButton value="Economy">Economy</ToggleButton>
                  <ToggleButton value="Premium">Premium</ToggleButton>
                  <ToggleButton value="Business">Business</ToggleButton>
                  <ToggleButton value="First Class">First Class</ToggleButton>
                </ToggleButtonGroup>
                <Box textAlign="center" mt={3}>
                  <Button variant="contained" color="error" fullWidth onClick={handlePopoverClose}>Done</Button>
                </Box>
              </Box>
            </Popover>
          </Grid>
        </Grid>

        <Box mt={4} textAlign="center">
          <Button variant="contained" size="large" color="warning" onClick={handleSearch}
            sx={{ borderRadius: '20px', px: 6, py: 1.5, fontSize: '1rem', fontWeight: 'bold', textTransform: 'none', backgroundColor: '#f60', '&:hover': { backgroundColor: '#e65100' }, boxShadow: '0px 4px 10px rgba(0,0,0,0.2)' }}>
            Search Flights
          </Button>
        </Box>



        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
          <DialogTitle>Confirm Booking</DialogTitle>
          <DialogContent>
            <Typography>Confirm booking for flight {selectedFlight?.flightNumber} on {selectedFlight?.date}?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleConfirmBooking}>Confirm</Button>
          </DialogActions>
        </Dialog>
      </Box>

    </Box>
    
    {/* Popular Domestic Destinations Section */}
    
    <Box  p={2} borderRadius={4} margin={5} sx={{ backgroundColor: '#FFFFFF'}}>
  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
    <Box>
      <Typography variant="h6" fontWeight="bold">Popular Destinations</Typography>
      <Typography variant="body2" color="#014491" >
        Search Flights & Places Hire to our most popular destinations
      </Typography>
    </Box>
    
  </Box>

  <Grid container spacing={2}>
    {[
      { from: 'Delhi (DEL)', to: 'Mumbai (BOM)' },
      { from: 'Mumbai (BOM)', to: 'Bangalore (BLR)' },
      { from: 'Patna (PAT)', to: 'Kolkata (CCU)' },
      { from: 'Kolkata (CCU)', to: 'Hyderabad (HYD)' },
      { from: 'Hyderabad (HYD)', to: 'Delhi (DEL)' },
      { from: 'Kolkata (CCU)', to: 'Mumbai (BOM)' },
      { from: 'Ahmedabad (AMD)', to: 'Mumbai (BOM)' },
      { from: 'Delhi (DEL)', to: 'Kolkata (CCU)' },
      { from: 'Pune (PNQ)', to: 'Delhi (DEL)' }
    ].map((route, index) => (
      <Grid item xs={12} sm={6} md={4} key={index}>
        <Paper
          elevation={0}
          sx={{
            border: '1px solid #ddd',
            borderRadius: 2,
            p: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: '#f0f0f0'
            }
          }}
       onClick={() =>
  navigate('/search-results', {
    state: {
      from: route.from,
      to: route.to,
      date: dayjs().format('YYYY-MM-DD'),
      adults: 1,
      children: 0,
      infants: 0
    }
  })
}

        >
          <Typography fontWeight="bold">{route.from.split(' ')[0]} ⇄ {route.to.split(' ')[0]}</Typography>
          <Typography fontSize="1.2rem">➔</Typography>
        </Paper>
      </Grid>
    ))}
  </Grid>
    </Box>
   
    </Box>

  );
};



export default HomePage;