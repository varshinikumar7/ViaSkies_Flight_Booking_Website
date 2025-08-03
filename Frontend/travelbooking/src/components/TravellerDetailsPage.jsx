import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, MenuItem, Checkbox, FormControlLabel
} from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



const TravellerDetailsPage = () => {
  const location = useLocation();
  const { flight, adults = 1, children = 0, infants = 0 } = location.state;

  const totalTravelers = adults + children + infants;
  const totalFare = flight.price * totalTravelers;

  const [travellers, setTravellers] = useState(
    Array.from({ length: totalTravelers }, () => ({
      title: '',
      firstName: '',
      lastName: '',
      gender: '',
      age: '',
    }))
  );

  const [contactDetails, setContactDetails] = useState({
    mobile: '',
    email: '',
    billingAddress: '',
    gstDetails: false,
    agreement: false
  });

  const handleTravellerChange = (index, field, value) => {
    const updated = [...travellers];
    updated[index][field] = value;
    setTravellers(updated);
  };

  const handleContactChange = (field, value) => {
    setContactDetails({ ...contactDetails, [field]: value });
  };

  const navigate = useNavigate();
 const handleSubmit = (e) => {
  e.preventDefault();

  if (!contactDetails.agreement) {
    alert('Please agree to the terms to proceed.');
    return;
  }

  navigate('/payment', {
    state: {
      travellers,
      contactDetails,
      flight,
      totalPrice: (adults + children + infants) * flight.price
    }
  });
};


  return (
    <Box
      p={2}
      maxWidth="1000px"
      mx="auto"
      marginTop="120px"
      borderRadius="12px"
      boxShadow="0 4px 10px rgba(0,0,0,0.1)"
      bgcolor="#f8faff"
      sx={{ border: '1px solid #d0e2ff' }}
    >
      <Typography variant="h4" gutterBottom color="#1565c0" fontWeight="bold">
        Traveller Details
      </Typography>

      {/* Flight Summary */}
      <Box
        mb={3}
        p={2}
        border="1px solid #90caf9"
        borderRadius="8px"
        bgcolor="#e3f2fd"
      >
        <Typography variant="h6" color="#0d47a1" fontWeight="bold">
          {flight.airline} | ₹{flight.price} x {totalTravelers} Traveller(s)
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {flight.from} ➞ {flight.to} | {flight.departureTime} - {flight.arrivalTime}
        </Typography>
        <Typography variant="h6" color="green" mt={1}>
          Total Fare: ₹{totalFare}
        </Typography>
      </Box>

      <form onSubmit={handleSubmit}>
        {/* Dynamic Traveller Forms */}
        {travellers.map((traveller, index) => (
          <Box
            key={index}
            mb={3}
            p={2}
            border="1px solid #bbdefb"
            borderRadius="8px"
            bgcolor="#ffffff"
            boxShadow="0 2px 6px rgba(0,0,0,0.05)"
          >
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Traveller {index + 1}
            </Typography>

            <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={2}>
              <TextField
                select
                size="small"
                label="Title"
                value={traveller.title}
                onChange={(e) => handleTravellerChange(index, 'title', e.target.value)}
                required fullWidth
              >
                <MenuItem value="Mr">Mr</MenuItem>
                <MenuItem value="Ms">Ms</MenuItem>
                <MenuItem value="Mrs">Mrs</MenuItem>
              </TextField>

              <TextField
                size="small"
                label="First Name"
                value={traveller.firstName}
                onChange={(e) => handleTravellerChange(index, 'firstName', e.target.value)}
                required fullWidth
              />

              <TextField
                size="small"
                label="Last Name"
                value={traveller.lastName}
                onChange={(e) => handleTravellerChange(index, 'lastName', e.target.value)}
                required fullWidth
              />

              <TextField
                select
                size="small"
                label="Gender"
                value={traveller.gender}
                onChange={(e) => handleTravellerChange(index, 'gender', e.target.value)}
                required fullWidth
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>

              <TextField
                size="small"
                label="Age"
                type="number"
                value={traveller.age}
                onChange={(e) => handleTravellerChange(index, 'age', e.target.value)}
                required fullWidth
              />
            </Box>
          </Box>
        ))}

        {/* Contact Details */}
        <Box mt={3} p={2} border="1px solid #90caf9" borderRadius="8px" bgcolor="#e3f2fd">
          <Typography variant="h6" gutterBottom color="#0d47a1" fontWeight="bold">
            Contact Details
          </Typography>

          <TextField
            size="small"
            label="Mobile Number"
            value={contactDetails.mobile}
            onChange={(e) => handleContactChange('mobile', e.target.value)}
            fullWidth sx={{ mb: 2 }} required
          />
          <TextField
            size="small"
            label="Email"
            type="email"
            value={contactDetails.email}
            onChange={(e) => handleContactChange('email', e.target.value)}
            fullWidth sx={{ mb: 2 }} required
          />
          <TextField
            size="small"
            label="Billing Address"
            multiline rows={2}
            value={contactDetails.billingAddress}
            onChange={(e) => handleContactChange('billingAddress', e.target.value)}
            fullWidth sx={{ mb: 2 }} required
          />

          <FormControlLabel
            control={<Checkbox
              checked={contactDetails.gstDetails}
              onChange={(e) => handleContactChange('gstDetails', e.target.checked)}
            />}
            label="Enter GST Details (Optional)"
          />

          <FormControlLabel
            control={<Checkbox
              checked={contactDetails.agreement}
              onChange={(e) => handleContactChange('agreement', e.target.checked)}
              required
            />}
            label="I understand and agree to the Privacy Policy, Terms & Conditions"
          />
        </Box>

        {/* Submit Button */}
        <Box mt={3} textAlign="center">
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ px: 4, py: 1, borderRadius: '30px', backgroundColor: '#1565c0', '&:hover': { backgroundColor: '#0d47a1' } }}
          >
            Proceed to Payment
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default TravellerDetailsPage;
