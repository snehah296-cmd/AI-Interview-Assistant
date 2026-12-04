const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// =========================
// TEST AI CONNECTION
// =========================

const testAI = async (req, res) => {
    try {
        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: "Generate one simple Java interview question."
        });

        res.json({
            success: true,
            demoMode: false,
            question: response.output_text
        });

    } catch (error) {
        console.error("AI Test Error:", error.message);

        res.status(500).json({
            success: false,
            message: "AI connection failed"
        });
    }
};


// =========================
// AI PERFORMANCE ANALYSIS
// =========================

const analyzeInterviewPerformance = async (req, res) => {

    try {

        const {
            subject,
            difficulty,
            results
        } = req.body;

        if (!results || results.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No test results provided"
            });
        }

        const total = results.length;

        const correct = results.filter(
            item => item.isCorrect === true
        ).length;

        const wrong = total - correct;

        const percentage = Math.round(
            (correct / total) * 100
        );


        // =========================
        // PREPARE TEST DATA
        // =========================

        const testData = results.map((item, index) => {

            return {
                questionNumber: index + 1,
                question: item.question,
                studentAnswer: item.studentAnswer,
                correctAnswer: item.correctAnswer,
                isCorrect: item.isCorrect,
                feedback: item.feedback
            };

        });


        // =========================
        // AI PROMPT
        // =========================

        const prompt = `
You are a professional technical interview coach.

Analyze this student's practice test performance.

Subject: ${subject}
Difficulty: ${difficulty}

Total Questions: ${total}
Correct Answers: ${correct}
Wrong Answers: ${wrong}
Score: ${percentage}%

Student Answers:
${JSON.stringify(testData, null, 2)}

Return ONLY valid JSON.

Use this exact JSON structure:

{
    "overallAnalysis": "Detailed analysis of the student's performance",
    "performanceRating": "Excellent, Good, Average, or Needs Improvement",
    "readinessScore": 0,
    "strongAreas": ["Strength 1", "Strength 2"],
    "weakAreas": ["Weak topic 1", "Weak topic 2"],
    "improvementSuggestions": ["Suggestion 1", "Suggestion 2"],
    "studyPlan": [
        {
            "day": "Day 1",
            "topic": "Topic name",
            "task": "What the student should study"
        },
        {
            "day": "Day 2",
            "topic": "Topic name",
            "task": "What the student should practice"
        },
        {
            "day": "Day 3",
            "topic": "Topic name",
            "task": "Revision task"
        }
    ],
    "interviewTips": ["Tip 1", "Tip 2", "Tip 3"]
}

Instructions:

1. Give an honest analysis based on the actual answers.
2. readinessScore must be between 0 and 100.
3. Identify strengths from correctly answered questions.
4. Identify weak topics from incorrect answers.
5. Make the study plan personalized to this student's mistakes.
6. Keep suggestions practical and beginner-friendly.
7. Do not give generic suggestions.
8. Do not include markdown or text outside JSON.
`;


        // =========================
        // CALL OPENAI
        // =========================

        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: prompt
        });


        // =========================
        // PARSE AI RESPONSE
        // =========================

        let analysis;

        try {

            analysis = JSON.parse(response.output_text);

        } catch (parseError) {

            console.error(
                "AI JSON Parsing Error:",
                response.output_text
            );

            return res.status(500).json({
                success: false,
                message: "AI returned an invalid analysis format"
            });

        }


        // =========================
        // SEND RESPONSE
        // =========================

        res.json({
            success: true,
            demoMode: false,
            analysis: analysis
        });


    } catch (error) {

        console.error(
            "AI Analysis Error:",
            error.message
        );


        // =========================
        // DEMO / FALLBACK RESPONSE
        // =========================

        const total = req.body.results?.length || 0;

        const correct = req.body.results?.filter(
            item => item.isCorrect === true
        ).length || 0;

        const percentage = total > 0
            ? Math.round((correct / total) * 100)
            : 0;


        res.json({

            success: true,

            demoMode: true,

            analysis: {

                overallAnalysis:
                    `You scored ${percentage}% in your test. Keep practicing to improve your interview performance.`,

                performanceRating:
                    percentage >= 80
                        ? "Excellent"
                        : percentage >= 60
                            ? "Good"
                            : percentage >= 40
                                ? "Average"
                                : "Needs Improvement",

                readinessScore: percentage,

                strongAreas: [
                    "Continue practicing topics you answered correctly."
                ],

                weakAreas: [
                    "Review the questions you answered incorrectly."
                ],

                improvementSuggestions: [
                    "Revise fundamental concepts.",
                    "Practice interview questions daily.",
                    "Understand the correct answers instead of memorizing."
                ],

                studyPlan: [

                    {
                        day: "Day 1",
                        topic: req.body.subject || "Fundamentals",
                        task: "Revise the basic concepts of your subject."
                    },

                    {
                        day: "Day 2",
                        topic: "Weak Topics",
                        task: "Practice questions you answered incorrectly."
                    },

                    {
                        day: "Day 3",
                        topic: "Mock Interview",
                        task: "Attempt a practice test and review your mistakes."
                    }

                ],

                interviewTips: [
                    "Explain concepts in your own words.",
                    "Practice answering questions out loud.",
                    "Understand the logic behind every answer."
                ]

            }

        });

    }

};


// =========================
// EXPORT FUNCTIONS
// =========================

module.exports = {
    testAI,
    analyzeInterviewPerformance
};

// const OpenAI = require("openai");

// const client = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY
// });

// // ===============================
// // TEST AI CONNECTION
// // ===============================

// const testAI = async (req, res) => {

//     try {

//         const response = await client.responses.create({
//             model: "gpt-4.1-mini",
//             input: "Generate one simple Java interview question."
//         });

//         res.json({
//             success: true,
//             demoMode: false,
//             question: response.output_text
//         });

//     }
//     catch (error) {

//         console.log("AI API Error:", error.message);

//         res.status(200).json({

//             success: true,
//             demoMode: true,

//             message: "AI API unavailable. Demo mode is active.",

//             question: "What is the difference between JDK, JRE, and JVM?"

//         });

//     }

// };


// // ===============================
// // AI INTERVIEW PERFORMANCE ANALYSIS
// // ===============================

// const analyzeInterviewPerformance = async (req, res) => {

//     try {

//         const {
//             subject,
//             difficulty,
//             results
//         } = req.body;


//         // Check test results

//         if (!results || results.length === 0) {

//             return res.status(400).json({

//                 success: false,

//                 message: "No test results provided"

//             });

//         }


//         // ===============================
//         // TRY REAL AI ANALYSIS
//         // ===============================

//         try {

//             const prompt = `

// You are an expert technical interviewer.

// Analyze the student's performance.

// Subject: ${subject}
// Difficulty: ${difficulty}

// Results:
// ${JSON.stringify(results, null, 2)}

// Return ONLY valid JSON:

// {
//     "overallAnalysis": "Performance summary",
//     "strongAreas": ["Concept 1"],
//     "weakAreas": ["Concept 2"],
//     "improvementSuggestions": ["Suggestion 1"],
//     "interviewTips": ["Tip 1"]
// }

// Analyze actual answers.
// Be encouraging and beginner friendly.
// Do not invent information.
// `;

//             const response = await client.responses.create({

//                 model: "gpt-4.1-mini",

//                 input: prompt

//             });


//             const aiText = response.output_text;


//             // Parse AI response

//             const analysis = JSON.parse(aiText);


//             return res.status(200).json({

//                 success: true,

//                 demoMode: false,

//                 analysis: analysis

//             });

//         }


//         // ===============================
//         // DEMO MODE FALLBACK
//         // ===============================

//         catch (aiError) {

//             console.log(
//                 "AI Analysis unavailable:",
//                 aiError.message
//             );


//             const totalQuestions = results.length;


//             // Find correct answers using common result fields

//             const correctAnswers = results.filter(item =>

//                 item.isCorrect === true ||

//                 item.correct === true ||

//                 item.status === "correct"

//             );


//             const wrongAnswers = results.filter(item =>

//                 item.isCorrect === false ||

//                 item.correct === false ||

//                 item.status === "wrong" ||

//                 item.status === "incorrect"

//             );


//             const correct = correctAnswers.length;

//             const wrong = wrongAnswers.length;


//             const percentage = totalQuestions > 0

//                 ? Math.round((correct / totalQuestions) * 100)

//                 : 0;


//             let overallAnalysis;


//             if (percentage >= 80) {

//                 overallAnalysis =
//                     "Excellent performance! You have demonstrated a good understanding of " +
//                     subject + ". Keep practicing to improve your interview confidence.";

//             }

//             else if (percentage >= 50) {

//                 overallAnalysis =
//                     "Good effort! You understand some important concepts of " +
//                     subject + ", but you need more practice with certain topics.";

//             }

//             else {

//                 overallAnalysis =
//                     "You are at the learning stage of " +
//                     subject + ". Review the fundamental concepts and practice more questions.";

//             }


//             const weakAreas = wrongAnswers.map(item =>

//                 item.question || "Review incorrect answers"

//             );


//             const analysis = {

//                 overallAnalysis: overallAnalysis,


//                 strongAreas: correct > 0

//                     ? [
//                         "You answered " + correct +
//                         " question(s) correctly."
//                     ]

//                     : [
//                         "Continue practicing to identify your strong concepts."
//                     ],


//                 weakAreas: weakAreas.length > 0

//                     ? weakAreas

//                     : [
//                         "Review the concepts covered in this test."
//                     ],


//                 improvementSuggestions: [

//                     "Review the correct answers of incorrectly answered questions.",

//                     "Practice more " + subject + " interview questions.",

//                     "Understand the concepts instead of memorizing answers."

//                 ],


//                 interviewTips: [

//                     "Explain concepts in simple words during interviews.",

//                     "Give practical examples whenever possible.",

//                     "Stay confident and practice regularly."

//                 ]

//             };


//             return res.status(200).json({

//                 success: true,

//                 demoMode: true,

//                 message: "Demo analysis generated because AI API is unavailable.",

//                 score: percentage,

//                 totalQuestions: totalQuestions,

//                 correctAnswers: correct,

//                 wrongAnswers: wrong,

//                 analysis: analysis

//             });

//         }

//     }

//     catch (error) {

//         console.log("Analysis Error:", error.message);

//         res.status(500).json({

//             success: false,

//             message: "Failed to generate performance analysis"

//         });

//     }

// };


// // ===============================
// // EXPORT FUNCTIONS
// // ===============================

// module.exports = {

//     testAI,

//     analyzeInterviewPerformance

// };