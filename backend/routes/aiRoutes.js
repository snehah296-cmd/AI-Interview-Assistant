const express = require("express");

const router = express.Router();

const {
    testAI,
    analyzeInterviewPerformance
} = require("../controllers/aiController");


// ===============================
// TEST AI CONNECTION
// ===============================

router.get("/test", testAI);


// ===============================
// INTERVIEW PERFORMANCE ANALYSIS
// ===============================

router.post("/analyze", analyzeInterviewPerformance);


module.exports = router;