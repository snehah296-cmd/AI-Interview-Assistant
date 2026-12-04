const express = require("express");

const router = express.Router();
const {
    addQuestion,
    getQuestions,
    getQuestionById,
    getPracticeQuestions,
    submitPracticeTest,
    getTestHistory,
    exportQuestion,
    exportSubjectQuestions,
    updateQuestion,
    deleteQuestion,
   // evaluateAnswer
} = require("../controllers/questionController");

// ===============================
// ADD QUESTION
// ===============================

router.post(
    "/",
    addQuestion
);


// ===============================
// GET ALL QUESTIONS
// ===============================

router.get(
    "/",
    getQuestions
);


// ===============================
// GET PRACTICE QUESTIONS
// ===============================

router.get("/practice", getPracticeQuestions);

router.post("/practice/submit", submitPracticeTest);
router.get("/practice/history", getTestHistory);

// AI answer evaluation
//router.post("/practice/evaluate", evaluateAnswer);
// ===============================
// GET SINGLE QUESTION
// ===============================

router.get(
    "/:id",
    getQuestionById
);


// ===============================
// EXPORT ONE QUESTION
// ===============================

router.get(
    "/export/:id",
    exportQuestion
);


// ===============================
// EXPORT QUESTIONS BY SUBJECT
// ===============================

router.get(
    "/export-subject/:subject",
    exportSubjectQuestions
);


// ===============================
// UPDATE QUESTION
// ===============================

router.put(
    "/:id",
    updateQuestion
);


// ===============================
// DELETE QUESTION
// ===============================

router.delete(
    "/:id",
    deleteQuestion
);


module.exports = router;