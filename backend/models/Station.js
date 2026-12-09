
const mongoose = require('mongoose');

// Schema for a single branch charging station
const branchSchema = new mongoose.Schema({
  name: String,              // Branch station name
  address: String,           // Branch address
  MobileNo: String,          // NEW: Station contact number
  chargingSpeed: String,     // Slow, Fast, etc.
  availablePorts: Number,    // Number of available charging ports

  // GPS location of the branch (longitude, latitude)
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  }
});

// Schema for the main charging station and its branches
const stationSchema = new mongoose.Schema({
  name: String,              // Main station name
  address: String,
  MobileNo: String,           // Main station phone number
  chargingSpeed: String,     // Charging speed
  availablePorts: Number,    // Available charging ports

  // Main station GPS location
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  },

  // Store multiple branch stations using branchSchema
  branchStations: [branchSchema]
});

// Create a 2dsphere index for nearby station searches
stationSchema.index({ location: '2dsphere' });

// Create and export Station model
module.exports = mongoose.model('Station', stationSchema);
