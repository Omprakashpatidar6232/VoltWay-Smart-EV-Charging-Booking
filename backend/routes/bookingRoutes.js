
const express = require("express");
const router = express.Router();

const {
    createBooking,
    getMyBookings,
    getBookingById,
    cancelBooking
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

// Create a new booking
router.post("/", protect, createBooking);

// Get logged-in user's bookings
router.get("/my-bookings", protect, getMyBookings);

// Get booking by ID
router.get("/:id", protect, getBookingById);

// Cancel booking
router.patch("/:id/cancel", protect, cancelBooking);

module.exports = router;
