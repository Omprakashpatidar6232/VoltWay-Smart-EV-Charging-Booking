const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const Station = require("./models/Station");

// Load environment variables from backend/.env
dotenv.config({
    path: path.join(__dirname, ".env")
});

const bhopalStations = [

    // 1. MP Nagar
    {
        name: "Statiq MLCP MP Nagar",
        address: "Zone-I, Maharana Pratap Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4340, 23.2330]
        }
    },

    // 2. Shymala Hills
    {
        name: "Statiq Lake View Charging Station",
        address: "Lake View Road, Shymala Hills, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.3970, 23.2380]
        }
    },

    // 3. DB City Mall
    {
        name: "EVDOQ DB City Mall",
        address: "DB City Mall, Zone-I, MP Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4320, 23.2335]
        }
    },

    // 4. Habibganj / Rani Kamlapati
    {
        name: "EVDOQ Bansal Plaza",
        address: "Bansal Plaza Mall, near Rani Kamlapati Railway Station, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4340, 23.2220]
        }
    },

    // 5. ISBT Habibganj
    {
        name: "EV COSMOS ISBT",
        address: "Katare Petrol Pump, near ISBT, Habibganj, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4350, 23.2220]
        }
    },

    // 6. JP Nagar
    {
        name: "BPCL JP Nagar Charging Station",
        address: "Chhola Road, JP Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 1,
        location: {
            type: "Point",
            coordinates: [77.4070, 23.2790]
        }
    },

    // 7. Govindpura
    {
        name: "Ather Grid Govindpura",
        address: "Raisen Road, Punjabi Bagh, Govindpura, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4240, 23.2780]
        }
    },

    // 8. Bairagarh
    {
        name: "Tata EV Charging Bairagarh",
        address: "Hemu Kalani, Bairagarh, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.3380, 23.2850]
        }
    },

    // 9. Main Road No. 3
    {
        name: "Tata Power Main Road No. 3",
        address: "Main Road No. 3, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4000, 23.2150]
        }
    },

    // 10. Kolar Road
    {
        name: "Kolar Road EV Point",
        address: "Kolar Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4150, 23.1850]
        }
    },

    // 11. Bawadiya Kalan
    {
        name: "Bawadiya Kalan EV Hub",
        address: "Near Shri Ram Colony, Hoshangabad Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4450, 23.1700]
        }
    },

    // 12. Misrod
    {
        name: "Statiq Misrod Charging Point",
        address: "Misrod, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4650, 23.1650]
        }
    },

    // 13. Chinar Fortune City
    {
        name: "Statiq Chinar Fortune City",
        address: "CI Hyundai, Chinar Fortune City, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4630, 23.1530]
        }
    },

    // 14. Trilanga
    {
        name: "Tata Power Trilanga",
        address: "Fortune Pride Road, Trilanga, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4130, 23.1900]
        }
    },

    // 15. Avinash Nagar
    {
        name: "Tata Power Avinash Nagar",
        address: "MGM - DRM Road, Avinash Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4300, 23.2250]
        }
    },

    // 16. Karond
    {
        name: "Karond EV Charging Point",
        address: "Karond, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4400, 23.3100]
        }
    },

    // 17. Ayodhya Bypass
    {
        name: "Ayodhya Bypass EV Hub",
        address: "Ayodhya Bypass, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4600, 23.2700]
        }
    },

    // 18. Neelbad
    {
        name: "Neelbad EV Charging Point",
        address: "Neelbad Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.3500, 23.1800]
        }
    },

    // 19. New Market
    {
        name: "New Market EV Point",
        address: "New Market, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4020, 23.2330]
        }
    },

    // 20. Govindpura Industrial Area
    {
        name: "Govindpura Industrial EV Hub",
        address: "Sector A, Govindpura Industrial Area, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4500, 23.2900]
        }
    },

    // 21. Shahpura
    {
        name: "Shahpura EV Charging Hub",
        address: "Shahpura, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4070, 23.2050]
        }
    },

    // 22. Arera Colony
    {
        name: "Arera Colony EV Point",
        address: "E-7 Arera Colony, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4210, 23.2150]
        }
    },

    // 23. 10 Number Market
    {
        name: "10 Number Market Charger",
        address: "10 Number Market, Arera Colony, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4180, 23.2070]
        }
    },

    // 24. 11 Number Stop
    {
        name: "11 Number Stop EV Hub",
        address: "11 Number Stop, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Rapid",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4240, 23.2020]
        }
    },

    // 25. Danish Nagar
    {
        name: "Danish Nagar Charging Point",
        address: "Danish Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4450, 23.1900]
        }
    },

    // 26. Gulmohar Colony
    {
        name: "Gulmohar Colony EV Station",
        address: "Gulmohar Colony, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4030, 23.1940]
        }
    },

    // 27. Baghmugalia
    {
        name: "Baghmugalia EV Hub",
        address: "Baghmugalia, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4540, 23.1800]
        }
    },

    // 28. Saket Nagar
    {
        name: "Saket Nagar Charging Point",
        address: "Saket Nagar, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4520, 23.2050]
        }
    },

    // 29. Katara Hills
    {
        name: "Katara Hills EV Station",
        address: "Katara Hills, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4750, 23.1650]
        }
    },

    // 30. Jatkhedi
    {
        name: "Jatkhedi EV Charging Point",
        address: "Jatkhedi, Hoshangabad Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Rapid",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4780, 23.1500]
        }
    },

    // 31. Raisen Road
    {
        name: "Raisen Road EV Hub",
        address: "Raisen Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4380, 23.2750]
        }
    },

    // 32. Piplani
    {
        name: "Piplani EV Charging Station",
        address: "Piplani, BHEL, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4630, 23.2750]
        }
    },

    // 33. BHEL Township
    {
        name: "BHEL Township EV Point",
        address: "BHEL Township, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.4720, 23.2820]
        }
    },

    // 34. Barkheda
    {
        name: "Barkheda EV Hub",
        address: "Barkheda, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4550, 23.2600]
        }
    },

    // 35. Awadhpuri
    {
        name: "Awadhpuri Charging Station",
        address: "Awadhpuri, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4780, 23.2500]
        }
    },

    // 36. Chhola Road
    {
        name: "Chhola Road EV Point",
        address: "Chhola Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.4140, 23.2920]
        }
    },

    // 37. Berasia Road
    {
        name: "Berasia Road EV Hub",
        address: "Berasia Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Standard",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.4080, 23.3050]
        }
    },

    // 38. Lalghati
    {
        name: "Lalghati EV Charging Point",
        address: "Lalghati, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Fast",
        availablePorts: 4,
        location: {
            type: "Point",
            coordinates: [77.3650, 23.2770]
        }
    },

    // 39. Airport Road
    {
        name: "Airport Road EV Hub",
        address: "Airport Road, Bhopal",
        MobileNo: "6232678901",
        chargingSpeed: "Rapid",
        availablePorts: 3,
        location: {
            type: "Point",
            coordinates: [77.3360, 23.2850]
        }
    },

    // 40. Kohefiza
    {
        name: "Kohefiza EV Station",
        address: "Kohefiza, Bhopal",
        MobileNo: "6232691617",
        chargingSpeed: "Standard",
        availablePorts: 2,
        location: {
            type: "Point",
            coordinates: [77.3750, 23.2700]
        }
    }

];





async function seedStations() {
    try {
        // Check whether MongoDB URI is available
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI not found in backend/.env");
        }

        // Connect to the same MongoDB database as the backend
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        // Remove existing station records
        await Station.deleteMany({});

        // Insert all 40 Bhopal stations
        await Station.insertMany(bhopalStations);

        console.log(
            `${bhopalStations.length} Bhopal stations inserted successfully!`
        );

    } catch (error) {
        console.error("Seeding error:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("MongoDB disconnected");
    }
}

seedStations();

