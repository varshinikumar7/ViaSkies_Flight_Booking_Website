const express = require("express");
const router = express.Router();
const Booking = require("../models/booking");
const Flight = require("../models/flights");

// Create booking
router.post("/create", async (req, res) => {
  try {
    const { flight, user, travelerDetails, totalTravelers, travelClass } = req.body;

    if (!flight || !user) {
      return res.status(400).json({ error: "Flight and User are required" });
    }

    // Calculate total amount
    const selectedFlight = await Flight.findById(flight._id);
    if (!selectedFlight) {
      return res.status(404).json({ error: "Flight not found" });
    }
    const totalAmount = selectedFlight.price * totalTravelers;

    const booking = new Booking({
      flight: flight._id, // ✅ store only ObjectId
      user: user._id,     // ✅ store only ObjectId
      travelerDetails,
      totalTravelers,
      travelClass,
      amountPaid: totalAmount,
      bookedAt: new Date()
    });

    await booking.save();
    res.status(201).json({ success: true, booking });
  } catch (error) {
    console.error(error);
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get user bookings
router.get("/", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ error: "Email parameter is required" });
    }

    const bookings = await Booking.find({ "user.email": email })
      .populate('flight')
      .sort({ bookedAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
