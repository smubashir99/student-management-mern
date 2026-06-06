const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* ✅ HOME ROUTE */
app.get("/", (req, res) => {
  res.send("Student Management API Running...");
});

/* ✅ HERE IS YOUR ROUTE (ADD THIS PART) */
const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

/* ✅ DATABASE CONNECTION */
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

/* ✅ SERVER START */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});