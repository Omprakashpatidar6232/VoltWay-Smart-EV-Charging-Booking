
// This allows your backend to communicate with Firebase Admin.


const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

// Read Firebase credentials from .env
const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
);

// Restore private key newlines
serviceAccount.private_key =
    serviceAccount.private_key.replace(/\\n/g, "\n");

// Initialize Firebase Admin
const firebaseApp = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount)
    });

console.log("Firebase Admin initialized successfully");

// Export Firebase Authentication
module.exports = getAuth(firebaseApp);
