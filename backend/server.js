require("dotenv").config();

console.log("API Key Loaded:", !!process.env.OPENAI_API_KEY);

const express = require("express");
const cors = require("cors");

const pool = require("./config/db");

const aiRoutes = require("./routes/aiRoutes");
const questionRoutes = require("./routes/questionRoutes");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");

const app = express();

app.use(cors());

app.use(express.json());

// ========================
// ROUTES
// ========================

app.use("/api/auth", authRoutes);

app.use("/api/questions", questionRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/resume", resumeRoutes);

// ========================
// TEST ROUTE
// ========================

app.get("/", (req, res) => {
    res.send("Smart Interview Coach Backend Running");
});

// ========================
// DATABASE TEST
// ========================

pool.query("SELECT NOW()", (err, result) => {

    if (err) {
        console.log("Database connection failed", err);
    }
    else {
        console.log("Database connected");
    }

});

// ========================
// SERVER START
// ========================

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});