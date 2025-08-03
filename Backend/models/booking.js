const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  travelerDetails: [{
    firstName: String,
    lastName: String,
    gender: String,
    age: Number,
    passportNumber: String,
    nationality: String
  }],
  totalTravelers: Number,
  travelClass: String,
  amountPaid: Number,
  bookedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
