const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Mock Database
let bookings = [];
let sosAlerts = [];

// 1. Hourly Booking API
app.post('/api/bookings', (req, res) => {
    const { userId, hotelId, duration, price } = req.body;
    const newBooking = { id: Date.now(), userId, hotelId, duration, price, status: 'Active' };
    bookings.push(newBooking);
    res.status(201).json({ message: "Booking Confirmed", booking: newBooking });
});

// 2. SOS Emergency API
app.post('/api/sos', (req, res) => {
    const { userId, location } = req.body;
    sosAlerts.push({ userId, location, time: new Date() });
    console.log(`🚨 SOS RECEIVED from User ${userId} at`, location);
    res.json({ status: "Help is on the way!" });
});

// 3. Service Status (Food/Ride)
app.get('/api/services/:type', (req, res) => {
    const { type } = req.params;
    res.json({ type, status: "Available", estimatedTime: "10 mins" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));