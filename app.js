require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const axios = require("axios"); // ⬅️ Required for weather API
const generateItinerary = require("./generateItinerary");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ POST endpoint for travel plan
app.post("/itinerary", async (req, res) => {
  const { from, to, dates, interests, budget } = req.body;

  try {
    // ✅ Get weather data from OpenWeather
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${to}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
    const weatherResponse = await axios.get(weatherUrl);
    const weather = weatherResponse.data;

    // ✅ Get AI itinerary from IBM Granite
    const aiResponse = await generateItinerary(from, to, dates, interests, budget);

    if (aiResponse.error) {
      return res.status(500).json({ error: "AI itinerary generation failed", details: aiResponse.error });
    }

    // ✅ Send both to frontend
    res.json({
      weather,
      choices: aiResponse.choices // 👈 this includes IBM's response
    });

  } catch (err) {
    console.error("❌ API error:", err.message);
    res.status(500).json({ error: "Something went wrong", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
