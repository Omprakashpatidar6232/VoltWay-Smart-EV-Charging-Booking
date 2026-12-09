
const Booking = require("../models/Booking");
const Station = require("../models/Station");


// ==========================================
// 1. CREATE NEW BOOKING
// ==========================================

exports.createBooking = async (req, res) => {

    try {

        // Get booking details from frontend
        const {
            stationId,
            bookingDate,
            bookingTime,
            chargingDuration,
            vehicleNumber
        } = req.body;


        // Check required fields
        if (
            !stationId ||
            !bookingDate ||
            !bookingTime ||
            !chargingDuration ||
            !vehicleNumber
        ) {

            return res.status(400).json({
                success: false,
                message: "Please provide all booking details."
            });

        }


        // Validate charging duration
        const duration = Number(chargingDuration);

        if (!Number.isInteger(duration) || duration < 1 || duration > 4) {

            return res.status(400).json({
                success: false,
                message: "Charging duration must be between 1 and 4 hours."
            });

        }


        // Find selected station in MongoDB
        const station = await Station.findById(stationId);

        if (!station) {

            return res.status(404).json({
                success: false,
                message: "Charging station not found."
            });

        }


        // Check available charging ports
        if (Number(station.availablePorts) <= 0) {

            return res.status(400).json({
                success: false,
                message: "No charging ports are currently available."
            });

        }


        // Calculate booking amount
        const PRICE_PER_HOUR = 50;

        const totalAmount = duration * PRICE_PER_HOUR;


        // Create booking
        const booking = await Booking.create({

            userId: req.user._id,

            stationId: station._id,

            stationName: station.name,

            stationAddress: station.address,

            stationMobile: station.MobileNo || "",

            vehicleNumber: vehicleNumber.trim().toUpperCase(),

            bookingDate: new Date(bookingDate),

            bookingTime,

            chargingDuration: duration,

            totalAmount,

            status: "Confirmed"

        });


        // Send success response
        res.status(201).json({

            success: true,

            message: "Charging slot booked successfully!",

            booking

        });

    } catch (error) {

        console.error("Create booking error:", error);

        res.status(500).json({

            success: false,

            message: "Unable to create booking.",
            error: error.message

        });

    }

};



// ==========================================
// 2. GET ALL BOOKINGS OF LOGGED-IN USER
// ==========================================

exports.getMyBookings = async (req, res) => {

    try {

        // Find bookings belonging to logged-in user
        const bookings = await Booking.find({

            userId: req.user._id

        }).sort({ createdAt: -1});
        res.status(200).json(bookings);


        res.status(200).json({

            success: true,

            totalBookings: bookings.length,

            bookings

        });

    } catch (error) {

        console.error("Get bookings error:", error);

        res.status(500).json({

            success: false,

            message: "Unable to fetch bookings."

        });

    }

};



// ==========================================
// 3. GET BOOKING BY ID
// ==========================================

exports.getBookingById = async (req, res) => {

    try {

        const booking = await Booking.findOne({

            _id: req.params.id,

            userId: req.user._id

        }).populate("stationId", "name address MobileNo");


        if (!booking) {

            return res.status(404).json({

                success: false,

                message: "Booking not found."

            });

        }


        res.status(200).json({

            success: true,

            booking

        });

    } catch (error) {

        console.error("Get booking error:", error);

        res.status(500).json({

            success: false,

            message: "Unable to fetch booking."

        });

    }

};



// ==========================================
// 4. CANCEL BOOKING
// ==========================================

exports.cancelBooking = async (req, res) => {

    try {

        const booking = await Booking.findOne({

            _id: req.params.id,

            userId: req.user._id

        });


        if (!booking) {

            return res.status(404).json({

                success: false,

                message: "Booking not found."

            });

        }


        if (booking.status === "Cancelled") {

            return res.status(400).json({

                success: false,

                message: "This booking is already cancelled."

            });

        }


        if (booking.status === "Completed") {

            return res.status(400).json({

                success: false,

                message: "Completed bookings cannot be cancelled."

            });

        }


        booking.status = "Cancelled";

        await booking.save();


        res.status(200).json({

            success: true,

            message: "Booking cancelled successfully.",

            booking

        });

    } catch (error) {

        console.error("Cancel booking error:", error);

        res.status(500).json({

            success: false,

            message: "Unable to cancel booking."

        });

    }

};
