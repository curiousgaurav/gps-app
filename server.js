const express = require('express');
const app = express();

// Sample classroom GPS location (replace with your actual coordinates)
const location = {
    latitude: 13.0827,   // Chennai example
    longitude: 80.2707
};

app.get('/gps', (req, res) => {
    res.json({
        classroom: "Cloud Lab",
        location: location
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});