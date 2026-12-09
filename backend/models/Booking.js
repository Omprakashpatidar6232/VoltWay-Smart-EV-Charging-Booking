
const mongoose = require("mongoose");

// Booking Schema
const bookingSchema = new mongoose.Schema({

    // User who made the booking
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Selected charging station
    stationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Station",
        required: true
    },

    // Station details
    stationName: {
        type: String,
        required: true
    },

    stationAddress: {
        type: String,
        required: true
    },

    stationMobile: {
        type: String,
        default: ""
    },

    // Vehicle information
    vehicleNumber: {
        type: String,
        required: true,
        trim: true,
        uppercase: true
    },

    // Charging slot details
    bookingDate: {
        type: Date,
        required: true
    },

    bookingTime: {
        type: String,
        required: true
    },

    chargingDuration: {
        type: Number,
        required: true,
        min: 1,
        max: 4
    },

    // Estimated booking amount
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },

    // Booking status
    status: {
        type: String,
        enum: [
            "Pending",
            "Confirmed",
            "Cancelled",
            "Completed"
        ],
        default: "Pending"
    }

}, {
    timestamps: true
});


// Export Booking Model
module.exports = mongoose.model("Booking", bookingSchema);
