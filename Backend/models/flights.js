//models/flights
const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema({
  airline: String,
  flightNumber: String,
  from: String,
  to: String,
  date: String,
  departureTime: String,
  arrivalTime: String,
  duration: String,
  price: Number,
  stops: Number,
  aircraft: String,
  seatsAvailable: Number,
  
});
module.exports = mongoose.model('Flight', FlightSchema);