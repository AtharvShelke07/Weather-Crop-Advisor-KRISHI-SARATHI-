const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");

router.post("/", async (req, res) => {
  const { city } = req.body;

  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${process.env.API_KEY}&units=metric`;

    console.log("🌍 Fetching weather for:", city); // DEBUG

    const response = await fetch(url);
    const data = await response.json();

    console.log("🌤 API response:", data); // DEBUG

    if (!response.ok) {
      return res.status(400).json(data);
    }

    res.json(data);
  } catch (err) {
    console.error("❌ Weather API error:", err);
    res.status(500).json({ error: "Weather API failed" });
  }
});

module.exports = router;
