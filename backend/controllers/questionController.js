
const pool = require("../config/db");
const ExcelJS = require("exceljs");

const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// ========================================
// ADD QUESTION
// ========================================

const addQuestion = async (req, res) => {

    try {

        const {
            question,
            answer,
            question_type,
            subject
        } = req.body;

        if (!question || !answer || !question_type || !subject) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }

        const result = await pool.query(
            `
            INSERT INTO questions
            (question, answer, question_type, subject)
            VALUES ($1, $2, $3, $4)
            RETURNING *
            `,
            [
                question,
                answer,
                question_type,
                subject
            ]
        );

        res.status(201).json({
            message: "Question saved successfully",
            data: result.rows[0]
        });

    }
    catch (error) {

        console.log("Add Question Error:", error);

        res.status(500).json({
            message: "Server error"
        });

    }

};


// ========================================
// GET ALL QUESTIONS
// ========================================

const getQuestions = async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT *
            FROM questions
            ORDER BY id
            `
        );

        res.status(200).json(result.rows);

    }
    catch (error) {

        console.log("Get Questions Error:", error);

        res.status(500).json({
            message: "Server error"
        });

    }

};


// ========================================
// GET SINGLE QUESTION BY ID
// ========================================

const getQuestionById = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `
            SELECT *
            FROM questions
            WHERE id = $1
            `,
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Question not found"
            });

        }

        res.status(200).json(result.rows[0]);

    }
    catch (error) {

        console.log("Get Question By ID Error:", error);

        res.status(500).json({
            message: "Server error"
        });

    }

};


// ========================================
// UPDATE QUESTION
// ========================================

const updateQuestion = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            question,
            answer,
            question_type,
            subject
        } = req.body;

        if (!question || !answer || !question_type || !subject) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }

        const result = await pool.query(
            `
            UPDATE questions
            SET
                question = $1,
                answer = $2,
                question_type = $3,
                subject = $4
            WHERE id = $5
            RETURNING *
            `,
            [
                question,
                answer,
                question_type,
                subject,
                id
            ]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Question not found"
            });

        }

        res.status(200).json({
            message: "Question updated successfully",
            data: result.rows[0]
        });

    }
    catch (error) {

        console.log("Update Question Error:", error);

        res.status(500).json({
            message: "Update failed"
        });

    }

};


// ========================================
// DELETE QUESTION
// ========================================

const deleteQuestion = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `
            DELETE FROM questions
            WHERE id = $1
            RETURNING *
            `,
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Question not found"
            });

        }

        res.status(200).json({
            message: "Question deleted successfully"
        });

    }
    catch (error) {

        console.log("Delete Question Error:", error);

        res.status(500).json({
            message: "Delete failed"
        });

    }

};


// ========================================
// EXPORT SINGLE QUESTION TO EXCEL
// ========================================

const exportQuestion = async (req, res) => {

    try {

        const { id } = req.params;

        const result = await pool.query(
            `
            SELECT *
            FROM questions
            WHERE id = $1
            `,
            [id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Question not found"
            });

        }

        const question = result.rows[0];

        const workbook = new ExcelJS.Workbook();

        const worksheet = workbook.addWorksheet("Question");

        worksheet.columns = [

            {
                header: "ID",
                key: "id",
                width: 10
            },

            {
                header: "Question",
                key: "question",
                width: 40
            },

            {
                header: "Answer",
                key: "answer",
                width: 50
            },

            {
                header: "Question Type",
                key: "question_type",
                width: 20
            },

            {
                header: "Subject",
                key: "subject",
                width: 20
            }

        ];

        worksheet.addRow(question);

        worksheet.getRow(1).font = {
            bold: true
        };

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=question.xlsx"
        );

        await workbook.xlsx.write(res);

        res.end();

    }
    catch (error) {

        console.log("Export Question Error:", error);

        if (!res.headersSent) {

            res.status(500).json({
                message: "Excel generation failed"
            });

        }

    }

};


// ========================================
// EXPORT SUBJECT QUESTIONS TO EXCEL
// ========================================

const exportSubjectQuestions = async (req, res) => {

    try {

        const { subject } = req.params;

        const result = await pool.query(
            `
            SELECT *
            FROM questions
            WHERE LOWER(subject) = LOWER($1)
            ORDER BY id
            `,
            [subject]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "No questions found for this subject"
            });

        }

        const workbook = new ExcelJS.Workbook();

        // Excel sheet name cannot contain certain characters
        // and cannot be longer than 31 characters

        let sheetName = subject
            .replace(/[\\/*?:\[\]]/g, "")
            .substring(0, 31);

        if (!sheetName) {
            sheetName = "Questions";
        }

        const worksheet = workbook.addWorksheet(sheetName);

        worksheet.columns = [

            {
                header: "ID",
                key: "id",
                width: 10
            },

            {
                header: "Question",
                key: "question",
                width: 40
            },

            {
                header: "Answer",
                key: "answer",
                width: 50
            },

            {
                header: "Question Type",
                key: "question_type",
                width: 20
            },

            {
                header: "Subject",
                key: "subject",
                width: 20
            }

        ];

        result.rows.forEach((item) => {

            worksheet.addRow(item);

        });

        worksheet.getRow(1).font = {
            bold: true
        };

        // Safe filename

        const safeSubject = subject.replace(
            /[^a-zA-Z0-9_-]/g,
            "_"
        );

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename=${safeSubject}_questions.xlsx`
        );

        await workbook.xlsx.write(res);

        res.end();

    }
    catch (error) {

        console.log("Export Subject Questions Error:", error);

        if (!res.headersSent) {

            res.status(500).json({
                message: "Excel export failed"
            });

        }

    }

};


// ========================================
// GET PRACTICE QUESTIONS
// ========================================

const getPracticeQuestions = async (req, res) => {

    try {

        const {
            subject,
            difficulty,
            limit
        } = req.query;

        let query = `
            SELECT id, question, question_type, subject
            FROM questions
        `;

        const conditions = [];
        const values = [];

        // SUBJECT FILTER

        if (subject) {

            values.push(subject);

            conditions.push(
                `LOWER(subject) = LOWER($${values.length})`
            );

        }

        // DIFFICULTY FILTER

        if (
            difficulty &&
            difficulty !== "All"
        ) {

            values.push(difficulty);

            conditions.push(
                `LOWER(question_type) = LOWER($${values.length})`
            );

        }

        // WHERE CONDITION

        if (conditions.length > 0) {

            query +=
                " WHERE " +
                conditions.join(" AND ");

        }

        // RANDOM QUESTIONS

        query += " ORDER BY RANDOM()";

        // LIMIT VALIDATION

        if (limit !== undefined) {

            const parsedLimit = Number(limit);

            if (
                !Number.isInteger(parsedLimit) ||
                parsedLimit <= 0
            ) {

                return res.status(400).json({
                    message: "Invalid question limit"
                });

            }

            values.push(parsedLimit);

            query += ` LIMIT $${values.length}`;

        }

        const result = await pool.query(
            query,
            values
        );

        res.status(200).json(result.rows);

    }
    catch (error) {

        console.log("Get Practice Questions Error:", error);

        res.status(500).json({
            message: "Failed to get practice questions"
        });

    }

};

// ========================================
// GENERATE AI PERFORMANCE ANALYSIS
// ========================================

const generateAIAnalysis = async (subject, difficulty, results) => {

    try {

        const prompt = `You are an expert technical interviewer.

Analyze the student's performance.

Subject: ${subject}
Difficulty: ${difficulty}

Results:
${JSON.stringify(results, null, 2)}

Return ONLY valid JSON in this format:

{
    "overallAnalysis": "Performance summary",
    "strongAreas": ["Concept 1"],
    "weakAreas": ["Concept 2"],
    "improvementSuggestions": ["Suggestion 1"],
    "interviewTips": ["Tip 1"]
}

Analyze actual answers.
Be encouraging and beginner friendly.
Do not invent information.`;

        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: prompt
        });

        const analysis = JSON.parse(response.output_text);

        return {
            demoMode: false,
            analysis: analysis
        };

    }
    catch (error) {

        console.log("AI Analysis Error:", error.message);

        // DEMO MODE FALLBACK

        const correctAnswers = results.filter(
            item => item.isCorrect === true
        );

        const wrongAnswers = results.filter(
            item => item.isCorrect === false
        );

        const percentage = results.length > 0
            ? Math.round((correctAnswers.length / results.length) * 100)
            : 0;

        let overallAnalysis;

        if (percentage >= 80) {

            overallAnalysis =
                `Excellent performance! You have demonstrated a good understanding of ${subject}.`;

        }
        else if (percentage >= 50) {

            overallAnalysis =
                `Good effort! You understand some concepts of ${subject}, but need more practice.`;

        }
        else {

            overallAnalysis =
                `Keep learning! Review the fundamentals of ${subject} and practice more questions.`;

        }

        return {

            demoMode: true,

            analysis: {

                overallAnalysis,

                strongAreas: correctAnswers.length > 0
                    ? [`You answered ${correctAnswers.length} questions correctly.`]
                    : ["Continue practicing to improve your understanding."],

                weakAreas: wrongAnswers.map(
                    item => item.question
                ),

                improvementSuggestions: [
                    `Review incorrect answers in ${subject}.`,
                    "Understand concepts instead of memorizing answers.",
                    "Practice more interview questions."
                ],

                interviewTips: [
                    "Explain concepts in simple words.",
                    "Give practical examples.",
                    "Stay confident during interviews."
                ]

            }

        };

    }

};

// ========================================
// SUBMIT PRACTICE TEST
// ========================================

const submitPracticeTest = async (req, res) => {

    try {

        const {
            answers,
            username,
            subject,
            difficulty
        } = req.body;

        // VALIDATION

        if (!Array.isArray(answers)) {

            return res.status(400).json({
                message: "Answers must be an array"
            });

        }

        if (!username || !subject || !difficulty) {

            return res.status(400).json({
                message: "Username, subject and difficulty are required"
            });

        }

        let correct = 0;
        let wrong = 0;

        const results = [];

        // CHECK EACH ANSWER

        for (const item of answers) {

            const questionId = item.questionId;

            const studentAnswer = item.studentAnswer || "";

            // FETCH QUESTION

            const result = await pool.query(
                `
                SELECT id, question, answer
                FROM questions
                WHERE id = $1
                `,
                [questionId]
            );

            // Skip invalid question ID

            if (result.rows.length === 0) {
                continue;
            }

            const questionData = result.rows[0];

            const correctAnswer = questionData.answer || "";

            // NORMALIZE ANSWERS

            const student = String(studentAnswer)
                .toLowerCase()
                .replace(/[^\w\s]/g, " ")
                .replace(/\s+/g, " ")
                .trim();

            const correctAns = String(correctAnswer)
                .toLowerCase()
                .replace(/[^\w\s]/g, " ")
                .replace(/\s+/g, " ")
                .trim();

            // FIND IMPORTANT KEYWORDS

            const correctWords = [
                ...new Set(
                    correctAns
                        .split(" ")
                        .filter(word => word.length > 3)
                )
            ];

            let matchedWords = 0;

            for (const word of correctWords) {

                if (student.includes(word)) {

                    matchedWords++;

                }

            }

            // CALCULATE MATCH PERCENTAGE

            const matchPercentage =
                correctWords.length > 0
                    ? (matchedWords / correctWords.length) * 100
                    : (
                        student === correctAns
                            ? 100
                            : 0
                    );

            // CHECK ANSWER

            const isCorrect =
                student.length > 0 &&
                (
                    student === correctAns ||
                    matchPercentage >= 30
                );

            // FEEDBACK

            let feedback = "";

            if (student.length === 0) {

                feedback =
                    "No answer provided. Try answering this question.";

            }
            else if (isCorrect) {

                feedback =
                    "Good job! You included important keywords in your answer.";

            }
            else {

                feedback =
                    "Your answer needs improvement. Review the correct answer and try again.";

            }

            // COUNT RESULT

            if (isCorrect) {

                correct++;

            }
            else {

                wrong++;

            }

            // STORE QUESTION RESULT

            results.push({

                questionId: questionId,

                question: questionData.question,

                studentAnswer: studentAnswer,

                correctAnswer: correctAnswer,

                isCorrect: isCorrect,

                matchPercentage: Math.round(matchPercentage),

                feedback: feedback

            });

        }

        // TOTAL CHECKED QUESTIONS

        const total = results.length;

        // CALCULATE FINAL PERCENTAGE

        const percentage =
            total > 0
                ? Number(((correct / total) * 100).toFixed(2))
                : 0;

        // SAVE TEST RESULT IN DATABASE

        const savedTest = await pool.query(
            `
            INSERT INTO test_results
            (
                username,
                subject,
                difficulty,
                total_questions,
                correct_answers,
                wrong_answers,
                percentage
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id
            `,
            [
                username,
                subject,
                difficulty,
                total,
                correct,
                wrong,
                percentage
            ]
        );

        const testResultId = savedTest.rows[0].id;

        // GENERATE AI ANALYSIS

const aiResult = await generateAIAnalysis(
    subject,
    difficulty,
    results
);

// SAVE AI ANALYSIS IN DATABASE

await pool.query(
    `
    UPDATE test_results
    SET ai_analysis = $1::jsonb
    WHERE id = $2
    `,
    [
        JSON.stringify(aiResult.analysis),
        testResultId
    ]
);

        // SEND RESULT TO FRONTEND
res.status(200).json({

    total,

    correct,

    wrong,

    percentage,

    results,

    testResultId,

    aiAnalysis: aiResult.analysis,

    demoMode: aiResult.demoMode

});

    }
    catch (error) {

        console.log("Submit Practice Test Error:", error);

        res.status(500).json({
            message: "Failed to submit test"
        });

    }

};


// ========================================
// SAVE AI ANALYSIS
// ========================================

const saveAIAnalysis = async (req, res) => {

    try {

        const {
            testResultId,
            aiAnalysis
        } = req.body;

        if (!testResultId || aiAnalysis === undefined || aiAnalysis === null) {

            return res.status(400).json({
                message: "Test ID and AI analysis are required."
            });

        }

        const saved = await pool.query(
            `
            UPDATE test_results
            SET ai_analysis = $1::jsonb
            WHERE id = $2
            RETURNING id
            `,
            [
                JSON.stringify(aiAnalysis),
                testResultId
            ]
        );

        if (saved.rows.length === 0) {

            return res.status(404).json({
                message: "Test result not found."
            });

        }

        res.status(200).json({

            success: true,

            message: "AI analysis saved successfully.",

            testResultId: saved.rows[0].id

        });

    }
    catch (error) {

        console.log("Save AI Analysis Error:", error);

        res.status(500).json({
            message: "Failed to save AI analysis."
        });

    }

};


// ========================================
// GET TEST HISTORY
// ========================================

// ========================================
// GET TEST HISTORY
// ========================================

const getTestHistory = async (req, res) => {

    try {

        const { username } = req.query;

        if (!username) {

            return res.status(400).json({
                message: "Username is required"
            });

        }

        const result = await pool.query(
            `
            SELECT
                id,
                username,
                subject,
                difficulty,
                total_questions,
                correct_answers,
                wrong_answers,
                percentage,
                test_date,
                ai_analysis
            FROM test_results
            WHERE username = $1
            ORDER BY test_date DESC
            `,
            [username]
        );

        res.status(200).json(result.rows);

    }
    catch (error) {

        console.log("Get Test History Error:", error);

        res.status(500).json({
            message: "Failed to get test history"
        });

    }

};

// ========================================
// EXPORT ALL CONTROLLERS
// ========================================

module.exports = {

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

    saveAIAnalysis

};
