const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  try {
    const { flight, user, travelerDetails, totalTravelers, travelClass, amountPaid } = req.body;

    if (!flight || !user) {
      return res.status(400).json({ error: "Flight and User are required" });
    }

    const booking = new Booking({
      flight,
      user,
      travelerDetails,
      totalTravelers,
      travelClass,
      amountPaid,
      bookingDate: new Date()
    });

    await booking.save();

    res.status(201).json({ success: true, booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error creating booking" });
  }
};
