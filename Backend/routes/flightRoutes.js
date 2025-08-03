const express = require('express');
const router = express.Router();
const Flight = require('../models/flights');

// @route   GET /api/flights
// @desc    Get flights based on from, to, date, and filters
router.get('/', async (req, res) => {
  const { from, to, date, airline, sort, time } = req.query;

  try {
    let query = {
      from,
      to,
      date,
    };

    if (airline && airline !== '') {
      query.airline = airline;
    }

    // Filter by departure time
    if (time && time !== '') {
      if (time === 'morning') {
        query.departureTime = { $gte: "05:00", $lt: "12:00" };
      } else if (time === 'afternoon') {
        query.departureTime = { $gte: "12:00", $lt: "17:00" };
      } else if (time === 'evening') {
        query.departureTime = { $gte: "17:00", $lt: "21:00" };
      } else if (time === 'night') {
        // Night flights: handle both sides of midnight
        query.$or = [
          { departureTime: { $gte: "21:00", $lt: "24:00" } },
          { departureTime: { $gte: "00:00", $lt: "05:00" } }
        ];
      }
    }

    let flightsQuery = Flight.find(query);

    // Sorting
    if (sort === 'priceLowToHigh') {
      flightsQuery = flightsQuery.sort({ price: 1 });
    } else if (sort === 'priceHighToLow') {
      flightsQuery = flightsQuery.sort({ price: -1 });
    }

    const flights = await flightsQuery;
    res.json(flights);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
