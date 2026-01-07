require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(bodyParser.json());

/* DB */
mongoose
  .connect("mongodb://localhost:27017/mywebsite", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error", err));

/* ROUTES */
const authRoutes = require("./routes/auth");
const feedbackRoutes = require("./routes/feedback");
const weatherRoutes = require("./routes/weather"); // ✅ IMPORTANT

app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/weather", weatherRoutes); // ✅ IMPORTANT

/* TEST ROUTE */
app.get("/test", (req, res) => {
  res.send("Backend working");
});

/* SERVER */
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
