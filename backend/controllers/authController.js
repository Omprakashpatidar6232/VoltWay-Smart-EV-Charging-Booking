
// Verifies Firebase token and creates JWT
// This is where your backend generates its own JWT.

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const admin = require('../config/firebaseAdmin');

// REGISTER USER USING YOUR EXISTING NODE.JS SYSTEM
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide username, email and password"
            });
        }

        // Pass the plain password to Mongoose.
        // User.js will hash it automatically before saving.
        const newUser = new User({
            username,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User registered successfully"
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};


// LOGIN USING YOUR EXISTING NODE.JS EMAIL/PASSWORD SYSTEM
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user || !user.password) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Use the password comparison method from User.js
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};


// LOGIN USING FIREBASE (GOOGLE OR EMAIL/PASSWORD)
exports.firebaseLogin = async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Firebase ID token is required"
            });
        }

        // Verify the Firebase ID token
        const decodedToken = await admin.verifyIdToken(idToken);

        const firebaseUid = decodedToken.uid;
        const email = decodedToken.email?.toLowerCase();

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Firebase account does not have an email"
            });
        }

        // First, find the user by Firebase UID
        let user = await User.findOne({ firebaseUid });

        // If not found, check whether this email already exists
        if (!user) {
            user = await User.findOne({ email });

            if (user) {
                // Only link an existing account if Firebase confirms
                // that the email address has been verified.
                if (!decodedToken.email_verified) {
                    return res.status(403).json({
                        success: false,
                        message: "Please verify your email before linking this account"
                    });
                }

                user.firebaseUid = firebaseUid;
                await user.save();
            }
        }

        // Create a MongoDB user for a new Firebase account
        if (!user) {
            const baseName =
                decodedToken.name ||
                email.split("@")[0];

            user = new User({
                username: `${baseName}_${firebaseUid.slice(-6)}`,
                email,
                firebaseUid
                // No password needed for Firebase users
            });

            await user.save();
        }

        // Generate a Node.js JWT for the booking middleware
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            success: true,
            message: "Firebase login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Firebase login error:", error);

        res.status(401).json({
            success: false,
            message: "Firebase authentication failed"
        });
    }
};
