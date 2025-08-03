import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Box, Typography, Button, Paper
} from '@mui/material';
import jsPDF from 'jspdf';

const PaymentPage = () => {
  const location = useLocation();
  const { travellers, contactDetails, flight, totalPrice } = location.state;

 const downloadTicket = () => {
  const doc = new jsPDF('landscape', 'mm', 'a5');

  travellers.forEach((passenger, i) => {
    if (i > 0) doc.addPage(); // Add new page for each passenger except the first

    // Header
    doc.setDrawColor(0);
    doc.setFillColor(66, 133, 244);
    doc.rect(10, 10, 190, 20, 'F');
    doc.setFontSize(14);
    doc.setTextColor(255);
    doc.text('BOARDING PASS', 15, 23);

    // Reset text color
    doc.setTextColor(0);
    doc.setFontSize(11);

    // Left
    doc.text(`Passenger: ${passenger.title} ${passenger.firstName} ${passenger.lastName}`, 15, 40);
    doc.text(`Flight: ${flight.flightNumber}`, 15, 50);
    doc.text(`Airline: ${flight.airline}`, 15, 60);
    doc.text(`From: ${flight.from}`, 15, 70);
    doc.text(`To: ${flight.to}`, 15, 80);
    doc.text(`Class: Economy`, 15, 90);

    // Right
    doc.text(`Date: ${flight.date}`, 130, 40);
    doc.text(`Departure: ${flight.departureTime}`, 130, 50);
    doc.text(`Arrival: ${flight.arrivalTime}`, 130, 60);
    

    // Divider
    doc.setLineDashPattern([2, 2], 0);
    doc.line(10, 95, 200, 95);

    // Total per passenger (split or repeat full)
    doc.setFontSize(14);
    doc.setTextColor(0, 128, 0);
    doc.text(`Total Amount: Rs.${totalPrice}`, 15, 105);
  });

  doc.save(`BoardingPass_${flight.flightNumber}.pdf`);
};



  return (
    <Box p={4} maxWidth="900px" mx="auto" paddingTop={12}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Payment Summary
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight="bold">Flight Info</Typography>
        <Typography>{flight.airline} - {flight.flightNumber}</Typography>
        <Typography>{flight.from} ➔ {flight.to}</Typography>
        <Typography>Departure: {flight.departureTime}</Typography>
        <Typography>Arrival: {flight.arrivalTime}</Typography>
        <Typography>Date: {flight.date}</Typography>
        <Typography mt={2} variant="h6" fontWeight="bold">Travellers</Typography>
        {travellers.map((t, i) => (
          <Typography key={i}>{t.title} {t.firstName} {t.lastName} ({t.gender}, Age: {t.age})</Typography>
        ))}
        <Typography mt={2} variant="h6" fontWeight="bold">
          Contact: {contactDetails.email}, {contactDetails.mobile}
        </Typography>
        <Typography mt={2} variant="h5" color="green">
          Total Amount: Rs.{totalPrice}
        </Typography>
      </Paper>

      <Box textAlign="center">
        <Button variant="contained" color="primary" onClick={downloadTicket}>
          Download Ticket
        </Button>
      </Box>
    </Box>
  );
};

export default PaymentPage;