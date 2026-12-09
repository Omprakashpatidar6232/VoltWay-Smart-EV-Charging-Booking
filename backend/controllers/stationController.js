
const Station = require('../models/Station');

// Get all charging stations from MongoDB
exports.getAllStations = async (req, res) => {
  try {
    const stations = await Station.find(); // Fetch all stations
    res.json(stations); // Send stations as JSON response
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Create and save a new charging station
exports.createStation = async (req, res) => {
  const { name, location, address, MobileNo, availablePorts, chargingSpeed } = req.body; // Get data from frontend

  try {
    const newStation = new Station({
      name,
      location,
      address,
      MobileNo,
      availablePorts,
      chargingSpeed,
    });

    await newStation.save(); // Save station in MongoDB
    res.status(201).json(newStation); // Return created station
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update an existing station using its ID
exports.updateStation = async (req, res) => {
  const stationId = req.params.id; // Get station ID from URL
  const updates = req.body; // Get updated data from frontend

  try {
    const station = await Station.findByIdAndUpdate(
      stationId, updates, { new: true } // Return updated document
    );

    if (!station) return res.status(404).json({ message: 'Station not found' });

    res.json(station); // Send updated station
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a station using its ID
exports.deleteStation = async (req, res) => {
  const stationId = req.params.id; // Get station ID from URL

  try {
    const station = await Station.findByIdAndDelete(stationId);

    if (!station) return res.status(404).json({ message: 'Station not found' });

    res.json({ message: 'Station deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Find charging stations near the user's current location
exports.getNearbyStations = async (req, res) => {

  // Get latitude, longitude and search distance from URL query
  const { lat, lng, maxDistance = 5000 } = req.query;

  // Check whether latitude and longitude are provided
  if (!lat || !lng) {
    return res.status(400).json({ message: 'Latitude and longitude are required' });
  }

  try {
    const stations = await Station.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            // MongoDB expects coordinates in [longitude, latitude] order
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(maxDistance) // Search within the given distance in metres
        }
      }
    });

    res.json(stations); // Return nearby stations
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
