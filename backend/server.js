
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables from backend/.env
dotenv.config({ path: path.join(__dirname, ".env") });

// Database connection
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const stationRoutes = require("./routes/stationRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

// Initialize Express app
const app = express();

// ------------------------------------
// CORS CONFIGURATION
// ------------------------------------

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "https://voltway-smart-ev-charging.web.app",
    "https://voltway-smart-ev-charging-booking-f.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log("Blocked by CORS:", origin);
            callback(null, false);
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// Apply CORS before API routes
app.use(cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors(corsOptions));

// ------------------------------------
// BODY PARSING MIDDLEWARE
// ------------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ------------------------------------
// API ROUTES
// ------------------------------------

app.use("/api/auth", authRoutes);
app.use("/api/stations", stationRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/bookings", bookingRoutes);

// ------------------------------------
// SERVE FRONTEND FILES
// ------------------------------------

const frontendPath = path.join(__dirname, "..", "frontend");

app.use(express.static(frontendPath));

// Default route
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// ------------------------------------
// START SERVER
// ------------------------------------

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
