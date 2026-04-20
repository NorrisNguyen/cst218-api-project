/**
 * Project: Stardew Valley Compendium
 * Author: Norris Nguyen
 * ------------------------------------
 * Connects to MongoDB
 * Configures middleware
 * Loads entry routes
 * Starts the Express Server
 * ------------------------------------
 * 
 * The goal of this Project is to have a neat website in which you can pull up 
 * information on Crops, Fish, Townsfolk, and other important objects from the Farming game Stardew Valley.
 * You can add, update, delete objects as the game gets updates.
 */
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = 3000;

const cropsRoutes = require("./routes/cropsRoutes");
const authRoutes = require("./routes/authRoutes");
const { requireAuth } = require("./middleware/auth");
const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middleware/logger");

// middleware to read JSON from requests
app.use(express.json());
app.use(logger);

// connect to MongoDB (local or Atlas connection string)
const MONGO_URI = "mongodb+srv://norrisnguyen-database:norrisnguyen-db@cst218nguyendatabase.xojubqs.mongodb.net/?appName=CST218NguyenDatabase";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Ok Helper
function ok(res, message, data = null) {
  return res.status(200).json({ message, data });
}

// Routes
app.use("/auth", authRoutes);
app.use("/crops", cropsRoutes);
app.use("/tasks", taskRoutes);

// Basic Routes
app.get("/", (req, res) => {
  res.send("This is my Stardew Project home page");
});

app.get("/fishing", (req, res) => {
  res.send("This is where you go to see a guide of all fishes, the season they are in, the weather they require, and time they come out.");
});

app.get("/npcs", (req, res) => {
  res.send("This is where I will have all the npc schedules, liked gifts, and other tidbits")
});

// Protected "who am I" route
app.get("/profile", requireAuth, (req, res) => {
  return ok(res, "You are authenticated", { userId: req.userId, email: req.email });
});

// 404 Handler
app.use((req, res) => {
 res.status(404).json({
   success: false,
   message: "Route not found"
 });
});

// Starting Server Line
app.listen(PORT, () => {
  console.log("Server listening on port " + PORT);
});