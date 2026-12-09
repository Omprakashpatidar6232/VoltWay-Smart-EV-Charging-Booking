// Receive Firebase login request
const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);

// Firebase login endpoint
router.post('/firebase-login', authController.firebaseLogin);

module.exports = router;
