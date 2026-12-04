import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./PracticeQuestions.css";

function PracticeQuestions() {

    const navigate = useNavigate();
    const location = useLocation();

    const resumePractice = location.state;

    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [aiAnalysis, setAiAnalysis] = useState(null);
const [analysisLoading, setAnalysisLoading] = useState(false);

    const [studentAnswers, setStudentAnswers] = useState({});
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);


    const [timedOutQuestions, setTimedOutQuestions] = useState([]);


    // Correct answer will appear only after voice completes
    const [spokenAnswers, setSpokenAnswers] = useState({});
    const [speakingIndex, setSpeakingIndex] = useState(null);

    // Test Setup
    const [testStarted, setTestStarted] = useState(
        Boolean(resumePractice)
    );

    const [selectedSubject, setSelectedSubject] = useState(
        resumePractice?.subject || ""
    );

    const [selectedDifficulty, setSelectedDifficulty] = useState(
        resumePractice?.difficulty || ""
    );

    const [numberOfQuestions, setNumberOfQuestions] = useState(
        resumePractice?.numberOfQuestions || 5
    );

    // Loading state
    const [loading, setLoading] = useState(false);

    // Voice Assistant States
    const [isListening, setIsListening] = useState(false);
    const [voiceError, setVoiceError] = useState("");

    // Interview Timer
const [timeLeft, setTimeLeft] = useState(30);
const [timerStarted, setTimerStarted] = useState(false);

    const recognitionRef = useRef(null);

    // =========================
    // SPEAK QUESTION
    // =========================

    const speakQuestion = () => {

        if (!window.speechSynthesis) {
            alert("Speech is not supported in this browser.");
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(
            currentQuestion.question
        );

        speech.lang = "en-IN";
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    };


    // =========================
    // SPEAK FEEDBACK + ANSWER
    // =========================
const speakFeedback = (item, index) => {

    if (!window.speechSynthesis) {
        alert("Speech is not supported in this browser.");
        return;
    }

    // If same question speech is running, stop it
    if (speakingIndex === index) {

        window.speechSynthesis.cancel();
        setSpeakingIndex(null);

        return;
    }

    // Stop previous speech
    window.speechSynthesis.cancel();

    setSpeakingIndex(index);

    // Hide correct answer until voice finishes
    setSpokenAnswers((prev) => ({
        ...prev,
        [index]: false
    }));

    // Speak feedback
    const feedbackSpeech = new SpeechSynthesisUtterance(
        item.feedback || "No feedback available"
    );

    feedbackSpeech.lang = "en-IN";
    feedbackSpeech.rate = 0.9;
    feedbackSpeech.pitch = 1;

    feedbackSpeech.onend = () => {

        // Speak correct answer
        const answerSpeech = new SpeechSynthesisUtterance(
            "Correct answer is: " + item.correctAnswer
        );

        answerSpeech.lang = "en-IN";
        answerSpeech.rate = 0.9;
        answerSpeech.pitch = 1;

        answerSpeech.onend = () => {

            setSpokenAnswers((prev) => ({
                ...prev,
                [index]: true
            }));

            setSpeakingIndex(null);

        };

        answerSpeech.onerror = () => {
            setSpeakingIndex(null);
        };

        window.speechSynthesis.speak(answerSpeech);

    };

    feedbackSpeech.onerror = () => {
        setSpeakingIndex(null);
    };

    window.speechSynthesis.speak(feedbackSpeech);
};


// =========================
// SPEAK AI ANALYSIS
// =========================
const speakAIAnalysis = () => {

    if (!window.speechSynthesis) {
        alert("Speech is not supported in this browser.");
        return;
    }

    if (!aiAnalysis) {
        return;
    }

    window.speechSynthesis.cancel();

    const strongAreas = aiAnalysis.strongAreas || [];
    const weakAreas = aiAnalysis.weakAreas || [];
    const suggestions = aiAnalysis.improvementSuggestions || [];
    const tips = aiAnalysis.interviewTips || [];
    const studyPlan = aiAnalysis.studyPlan || [];

    const analysisText = `

        Overall Analysis.
        ${aiAnalysis.overallAnalysis || ""}

        Performance Rating.
        ${aiAnalysis.performanceRating || ""}

        Interview Readiness Score.
        ${aiAnalysis.readinessScore || result?.percentage || 0} out of 100.

        Your Strengths.
        ${strongAreas.join(". ")}

        Areas to Improve.
        ${weakAreas.join(". ")}

        Improvement Suggestions.
        ${suggestions.join(". ")}

        Personalized Study Plan.
        ${studyPlan.map(
            item => `${item.day}. ${item.topic}. ${item.task}`
        ).join(". ")}

        Interview Tips.
        ${tips.join(". ")}

    `;

    const speech = new SpeechSynthesisUtterance(analysisText);

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;

    speech.onend = () => {
        setSpeakingIndex(null);
    };

    speech.onerror = () => {
        setSpeakingIndex(null);
    };

    setSpeakingIndex("ai");

    window.speechSynthesis.speak(speech);

};

    // =========================
    // START VOICE INPUT
    // =========================

    const startListening = () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            setVoiceError(
                "Speech recognition is not supported. Please use Google Chrome."
            );

            return;
        }

        setVoiceError("");

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognitionRef.current = recognition;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {

            const spokenText =
                event.results[0][0].transcript;

            setStudentAnswers((previousAnswers) => ({
                ...previousAnswers,
                [currentQuestion.id]: spokenText
            }));

        };

        recognition.onerror = (event) => {

            console.log("Voice error:", event.error);

            setVoiceError(
                "Voice recognition failed: " + event.error
            );

            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };


    // =========================
    // STOP VOICE INPUT
    // =========================

    const stopListening = () => {

        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        setIsListening(false);
    };


    // =========================
    // STOP VOICE WHEN PAGE CLOSED
    // =========================

    useEffect(() => {

        return () => {

            if (recognitionRef.current) {
                recognitionRef.current.abort();
            }

            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }

        };

    }, []);

    // =========================
// CURRENT QUESTION
// =========================

const currentQuestion = questions[currentIndex];



// =========================
// AUTO SPEAK QUESTION + TIMER
// =========================

useEffect(() => {

    if (!testStarted || loading || result) {
        return;
    }

    const question = questions[currentIndex];

    if (!question) {
        return;
    }

    
  // Reset timer for new question
setTimeLeft(30);
setTimerStarted(false);

    if (!window.speechSynthesis) {
        setTimerStarted(true);
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        question.question
    );

    speech.lang = "en-IN";
    speech.rate = 0.9;

    // Start timer after question speech finishes
    speech.onend = () => {
        setTimerStarted(true);
    };

    // Start timer if speech fails
    speech.onerror = () => {
        setTimerStarted(true);
    };

    window.speechSynthesis.speak(speech);

    return () => {
        window.speechSynthesis.cancel();
    };

}, [currentIndex, questions, testStarted, loading, result]);

    // =========================
    // FETCH PRACTICE QUESTIONS
    // =========================

    useEffect(() => {

        const fetchQuestions = async () => {

            try {

                setLoading(true);

                console.log("Subject:", selectedSubject);
                console.log("Difficulty:", selectedDifficulty);
                console.log("Number:", numberOfQuestions);

                const response = await API.get(
                    "/questions/practice",
                    {
                        params: {
                            subject: selectedSubject,
                            difficulty: selectedDifficulty,
                            limit: numberOfQuestions
                        }
                    }
                );

                setQuestions(response.data);
                setCurrentIndex(0);

            }
            catch (error) {

                console.log(error);

                alert("Failed to load questions.");

            }
            finally {

                setLoading(false);

            }

        };

        if (testStarted) {
            fetchQuestions();
        }

    }, [
        testStarted,
        selectedSubject,
        selectedDifficulty,
        numberOfQuestions
    ]);

// =========================
// INTERVIEW TIMER
// =========================
useEffect(() => {

    if (!timerStarted) {
        return;
    }

    if (timeLeft <= 0) {

        setTimedOutQuestions((prev) => {
    if (prev.includes(currentIndex)) {
        return prev;
    }

    return [...prev, currentIndex];
});

        // Stop voice recording
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        return;
    }

    const timer = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);

}, [timerStarted, timeLeft, currentIndex]);

    // =========================
    // TEST SETUP SCREEN
    // =========================

    if (!testStarted && !resumePractice) {

        return (

            <div className="practice-page">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-5 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
                >
                    ← Back
                </button>

                <h1>Start Your Practice Test 📝</h1>

                <div className="practice-card test-setup-card">

                    <h2 className="text-2xl font-bold text-center">
                        Test Setup
                    </h2>


                    {/* SUBJECT */}

                    <div className="setup-field">

                        <label className="text-xl ml-[20%] text-gray-800 font-bold">
                            Choose Subject :
                        </label>

                        <select
                            value={selectedSubject}
                            className="ml-[11%] border border-gray-300"
                            onChange={(e) =>
                                setSelectedSubject(e.target.value)
                            }
                        >

                            <option value="">
                                Select Subject
                            </option>

                            <option value="Java">
                                Java
                            </option>

                            <option value="JavaScript">
                                JavaScript
                            </option>

                            <option value="React">
                                React
                            </option>

                            <option value="Node.js">
                                Node.js
                            </option>

                            <option value="MongoDB">
                                MongoDB
                            </option>

                            <option value="SQL">
                                SQL
                            </option>

                            <option value="Python">
                                Python
                            </option>

                            <option value="HTML">
                                HTML
                            </option>

                            <option value="CSS">
                                CSS
                            </option>

                        </select>

                    </div>

                    <br />


                    {/* NUMBER OF QUESTIONS */}

                    <div className="setup-field">

                        <label className="text-xl ml-[20%] text-gray-800 font-bold">
                            Number of Questions :
                        </label>

                        <select
                            value={numberOfQuestions}
                            className="ml-6 w-[17%] border border-gray-300"
                            onChange={(e) =>
                                setNumberOfQuestions(
                                    Number(e.target.value)
                                )
                            }
                        >

                            <option value={5}>
                                5
                            </option>

                            <option value={10}>
                                10
                            </option>

                            <option value={15}>
                                15
                            </option>

                            <option value={20}>
                                20
                            </option>

                        </select>

                    </div>

                    <br />


                    {/* DIFFICULTY */}

                    <div className="setup-field">

                        <label className="text-xl ml-[20%] text-gray-800 font-bold">
                            Difficulty Level :
                        </label>

                        <select
                            value={selectedDifficulty}
                            className="ml-[11%] border border-gray-300"
                            onChange={(e) =>
                                setSelectedDifficulty(e.target.value)
                            }
                        >

                            <option value="">
                                Select Difficulty
                            </option>

                            <option value="Easy">
                                Easy
                            </option>

                            <option value="Medium">
                                Medium
                            </option>

                            <option value="Hard">
                                Hard
                            </option>

                            <option value="All">
                                All Levels
                            </option>

                        </select>

                    </div>

                    <br />
                    <br />


                    {/* START TEST */}

                    <button
                        className="start-test-btn px-2 py-2 text-xl ml-[38%] hover:bg-blue-700 bg-blue-500 text-white border border-blue-300"
                        onClick={() => {

                            if (!selectedSubject) {

                                alert("Please select a subject");

                                return;
                            }

                            if (!selectedDifficulty) {

                                alert("Please select difficulty");

                                return;
                            }

                            setQuestions([]);
setStudentAnswers({});
setCurrentIndex(0);
setResult(null);
setShowResult(false);
setSpokenAnswers({});
setTimedOutQuestions([]);

setAiAnalysis(null);
setAnalysisLoading(false);

setTimeLeft(30);
setTimerStarted(false);
setIsListening(false);
setVoiceError("");

setTestStarted(true);
                        }}
                    >

                        Start Test 🚀

                    </button>

                </div>

            </div>

        );

    }


    // =========================
    // LOADING SCREEN
    // =========================

    if (loading) {

        return (

            <div className="practice-page">

                <div className="result-card">

                    <h2>
                        Loading Questions...
                    </h2>

                    <p>
                        Please wait while we prepare your test.
                    </p>

                </div>

            </div>

        );

    }


    // =========================
    // NO QUESTIONS FOUND
    // =========================

    if (!loading && questions.length === 0) {

        return (

            <div className="practice-page">

                <div className="result-card">

                    <h2>
                        No Questions Available 😕
                    </h2>

                    <p>
                        No questions were found for the selected
                        subject and difficulty.
                    </p>

                    <button
                        className="show-result-btn"
                        onClick={() => {

                            setTestStarted(false);
                            setQuestions([]);

                        }}
                    >

                        Back to Test Setup

                    </button>

                </div>

            </div>

        );

    }


    // =========================
    // TEST COMPLETED SCREEN
    // =========================

    if (result && !showResult) {

        return (

            <div className="practice-page">

                <div className="result-card">

                    <h1>
                        Test Completed 🎉
                    </h1>

                    <p>
                        Your test has been submitted successfully.
                    </p>

                    <button
                        className="show-result-btn"
                        onClick={() =>
                            setShowResult(true)
                        }
                    >

                        Show Result

                    </button>

                </div>

            </div>

        );

    }

    // =========================
// INTERVIEW PERFORMANCE ANALYSIS
// =========================

const performanceAnalysis = result?.results
    ? (() => {

        const questionResults = result.results;

        const strongAreas = questionResults.filter(
            (item) => Number(item.matchPercentage) >= 70
        );

        const weakAreas = questionResults.filter(
            (item) => Number(item.matchPercentage) < 50
        );

        const averageScore = Number(result.percentage);

        let performanceLevel = "";
        let performanceMessage = "";

        if (averageScore >= 80) {
            performanceLevel = "Excellent 🌟";
            performanceMessage =
                "You have performed very well. Your interview preparation is on the right track.";
        }
        else if (averageScore >= 60) {
            performanceLevel = "Good 👍";
            performanceMessage =
                "You have a good understanding, but some concepts need more practice.";
        }
        else if (averageScore >= 40) {
            performanceLevel = "Needs Improvement 📚";
            performanceMessage =
                "You should revise important concepts and practice more interview questions.";
        }
        else {
            performanceLevel = "Keep Practicing 💪";
            performanceMessage =
                "Don't worry! Focus on fundamentals and practice regularly to improve.";
        }

        const suggestions = [];

        if (weakAreas.length > 0) {

            suggestions.push(
                "Revise the concepts of questions where your score was below 50%."
            );

            suggestions.push(
                "Try answering questions in your own words with practical examples."
            );

        }

        if (questionResults.some(
            (item) => !item.studentAnswer
        )) {

            suggestions.push(
                "Avoid leaving questions unanswered. Try to explain whatever you know."
            );

        }

        if (averageScore < 60) {

            suggestions.push(
                "Practice basic interview questions before moving to advanced topics."
            );

        }
        else {

            suggestions.push(
                "Continue practicing medium and difficult interview questions."
            );

        }

        return {
            strongAreas,
            weakAreas,
            performanceLevel,
            performanceMessage,
            suggestions
        };

    })()
    : null;

    // =========================
    // RESULT SCREEN
    // =========================

    if (result && showResult) {

        return (

            <div className="practice-page">

<button
    onClick={() => navigate(-1)}
    className="mb-5 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
>
    ← Back to Practice Dashboard
</button>

                <h1>
                    Test Result 🎉
                </h1>


                {/* PERFORMANCE SUMMARY */}

                <div className="result-card">

                    <h2>
                        Performance Summary
                    </h2>

                    <div className="result-details">

                        <div>

                            <h3>
                                Total Questions
                            </h3>

                            <p>
                                {result.total}
                            </p>

                        </div>


                        <div>

                            <h3>
                                Correct Answers
                            </h3>

                            <p>
                                {result.correct}
                            </p>

                        </div>


                        <div>

                            <h3>
                                Wrong Answers
                            </h3>

                            <p>
                                {result.wrong}
                            </p>

                        </div>


                        <div>

                            <h3>
                                Percentage
                            </h3>

                            <p>
                                {result.percentage}%
                            </p>

                        </div>

                    </div>

                </div>

{/* ========================= */}
{/* AI GENERATED ANALYSIS */}
{/* ========================= */}

<div className="result-card ai-analysis-card">

    <h2>
        🤖 AI Interview Analysis
    </h2>

<button
    type="button"
    onClick={() => {

        if (speakingIndex === "ai") {

            window.speechSynthesis.cancel();
            setSpeakingIndex(null);

        } else {

            speakAIAnalysis();

        }

    }}
    disabled={analysisLoading || !aiAnalysis}
>
    {speakingIndex === "ai"
        ? "⏹ Stop Speaking"
        : "🔊 Listen to AI Analysis"}
</button>

    {/* LOADING */}

    {analysisLoading && (

        <div className="ai-loading">

            <h3>
                🧠 Analyzing Your Performance...
            </h3>

            <p>
                AI is reviewing your answers and preparing
                personalized feedback. Please wait.
            </p>

        </div>

    )}

    {/* AI ANALYSIS */}

    {!analysisLoading && aiAnalysis && (

        <div className="ai-analysis-content">

            {/* OVERALL ANALYSIS */}

            <div className="ai-section">

                <h3>
                    📊 Overall Analysis
                </h3>

                <p>
                    {aiAnalysis.overallAnalysis}
                </p>

            </div>
{/* PERFORMANCE RATING */}

<div className="ai-section">

    <h3>🏆 Performance Rating</h3>

    <p className="text-2xl font-bold">
        {aiAnalysis.performanceRating || "Not Available"}
    </p>

</div>


{/* INTERVIEW READINESS SCORE */}

<div className="ai-section">

    <h3>🎯 Interview Readiness Score</h3>

    <p className="text-3xl font-bold">
        {aiAnalysis.readinessScore ?? result.percentage}/100
    </p>

    <div className="w-full bg-gray-200 rounded-full h-4 mt-3">

        <div
            className="bg-green-500 h-4 rounded-full"
            style={{
                width: `${Math.min(
                    100,
                    Math.max(
                        0,
                        Number(aiAnalysis.readinessScore ?? result.percentage)
                    )
                )}%`
            }}
        />

    </div>

</div>

            {/* STRONG AREAS */}

            <div className="ai-section">

                <h3>
                    💪 Your Strengths
                </h3>

                <ul>

                    {aiAnalysis.strongAreas?.map(
                        (item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        )
                    )}

                </ul>

            </div>


            {/* WEAK AREAS */}

            <div className="ai-section">

                <h3>
                    📉 Areas to Improve
                </h3>

                <ul>

                    {aiAnalysis.weakAreas?.map(
                        (item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        )
                    )}

                </ul>

            </div>


            {/* IMPROVEMENT SUGGESTIONS */}

            <div className="ai-section">

                <h3>
                    💡 Improvement Suggestions
                </h3>

                <ul>

                    {aiAnalysis.improvementSuggestions?.map(
                        (item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        )
                    )}

                </ul>

            </div>

{/* PERSONALIZED STUDY PLAN */}

<div className="ai-section">

    <h3>📚 Personalized Study Plan</h3>

    {aiAnalysis.studyPlan?.length > 0 ? (

        aiAnalysis.studyPlan.map((item, index) => (

            <div
                key={index}
                className="my-4 p-4 border rounded-lg"
            >

                <h4 className="font-bold text-lg">
                    {item.day}
                </h4>

                <p>
                    <strong>Topic:</strong> {item.topic}
                </p>

                <p>
                    <strong>Task:</strong> {item.task}
                </p>

            </div>

        ))

    ) : (

        <p>
            Personalized study plan is not available.
        </p>

    )}

</div>
            {/* INTERVIEW TIPS */}

            <div className="ai-section">

                <h3>
                    🎯 Interview Tips
                </h3>

                <ul>

                    {aiAnalysis.interviewTips?.map(
                        (item, index) => (

                            <li key={index}>
                                {item}
                            </li>

                        )
                    )}

                </ul>

            </div>

        </div>

    )}

    {/* ANALYSIS FAILED */}

    {!analysisLoading && !aiAnalysis && (

        <div className="ai-error">

            <p>
                ⚠️ AI analysis could not be generated.
            </p>

            <p>
                You can still review your test results
                and question-wise feedback below.
            </p>

        </div>

    )}

</div>


                {/* ========================= */}
{/* INTERVIEW PERFORMANCE ANALYSIS */}
{/* ========================= */}

<div className="result-card performance-analysis">
    <h2>
        📊 Interview Performance Analysis
    </h2>

    {/* PERFORMANCE LEVEL */}

    <div className="text-center my-5">

        <h3 className="text-2xl font-bold">
            {performanceAnalysis.performanceLevel}
        </h3>

        <p className="mt-2">
            {performanceAnalysis.performanceMessage}
        </p>

    </div>


    {/* STRONG AREAS */}

    <div className="my-5 p-4 border border-green-300 rounded-lg">

        <h3 className="text-xl font-bold text-green-700">
            💪 Strong Areas
        </h3>

        {performanceAnalysis.strongAreas.length > 0 ? (

            performanceAnalysis.strongAreas.map(
                (item, index) => (

                    <div key={index} className="my-3">

                        <p>
                            <strong>Question:</strong>{" "}
                            {item.question}
                        </p>

                        <p className="text-green-700">
                            Score: {item.matchPercentage}%
                        </p>

                    </div>

                )
            )

        ) : (

            <p>
                No strong areas identified yet.
                Keep practicing to improve your performance.
            </p>

        )}

    </div>


    {/* WEAK AREAS */}

    <div className="my-5 p-4 border border-red-300 rounded-lg">

        <h3 className="text-xl font-bold text-red-700">
            📉 Weak Areas
        </h3>

        {performanceAnalysis.weakAreas.length > 0 ? (

            performanceAnalysis.weakAreas.map(
                (item, index) => (

                    <div key={index} className="my-3">

                        <p>
                            <strong>Question:</strong>{" "}
                            {item.question}
                        </p>

                        <p className="text-red-700">
                            Score: {item.matchPercentage}%
                        </p>

                        {item.feedback && (

                            <p>
                                <strong>Reason:</strong>{" "}
                                {item.feedback}
                            </p>

                        )}

                    </div>

                )
            )

        ) : (

            <p>
                Great! No major weak areas were identified.
            </p>

        )}

    </div>


    {/* IMPROVEMENT SUGGESTIONS */}

    <div className="my-5 p-4 border border-yellow-300 rounded-lg">

        <h3 className="text-xl font-bold">
            💡 Improvement Suggestions
        </h3>

        <ul className="list-disc ml-6 mt-3">

            {performanceAnalysis.suggestions.map(
                (suggestion, index) => (

                    <li key={index} className="my-2">
                        {suggestion}
                    </li>

                )
            )}

        </ul>

    </div>


    {/* INTERVIEW TIPS */}

    <div className="my-5 p-4 border border-blue-300 rounded-lg">

        <h3 className="text-xl font-bold">
            🎯 Interview Preparation Tips
        </h3>

        <ul className="list-disc ml-6 mt-3">

            <li className="my-2">
                Understand concepts instead of memorizing answers.
            </li>

            <li className="my-2">
                Practice explaining technical concepts in simple words.
            </li>

            <li className="my-2">
                Give practical examples whenever possible.
            </li>

            <li className="my-2">
                Practice speaking confidently and clearly.
            </li>

            <li className="my-2">
                Revise weak topics and attempt practice tests regularly.
            </li>

        </ul>

    </div>

</div>


                {/* QUESTION-WISE RESULTS */}

                <div className="question-results">

                    <h2>
                        Question-wise Results
                    </h2>


                    {result.results.map(
                        (item, index) => (

                            <div
                                className="question-result-card"
                                key={item.questionId}
                            >

                                <h3>
                                    Question {index + 1}
                                </h3>


                                <p>
                                    <strong>Question:</strong>{" "}
                                    {item.question}
                                </p>


                                <p>
                                    <strong>Your Answer:</strong>{" "}
                                    {item.studentAnswer ||
                                        "Not Answered"}
                                </p>


                                {/* RESULT */}

                                <p>
                                    <strong>Result:</strong>{" "}
                                    {item.isCorrect
                                        ? "✅ Correct"
                                        : "❌ Wrong"}
                                </p>


                                {/* SCORE */}

                                <p>
                                    <strong>Score:</strong>{" "}
                                    {item.matchPercentage}%
                                </p>


                                {/* WRITTEN FEEDBACK */}

                                {/* <p>
                                    <strong>Feedback:</strong>{" "}
                                    {item.feedback}
                                </p> */}

                                {/* WRITTEN FEEDBACK */}

                            {item.feedback && (

                            <p className="feedback-text">
                             <strong>AI Feedback:</strong>{" "}
                                 {item.feedback}
                            </p>

                            )}

                                {/* SPEAK FEEDBACK + CORRECT ANSWER */}

<button
    type="button"
    onClick={() => speakFeedback(item, index)}
>
    {speakingIndex === index
        ? "⏹ Stop Speaking"
        : "🔊 Listen to Feedback & Answer"}
</button>
                                {/* SHOW CORRECT ANSWER AFTER SPEECH */}

                                {spokenAnswers[index] && (

                                    <p>
                                        <strong>Correct Answer:</strong>{" "}
                                        {item.correctAnswer}
                                    </p>

                                )}

                            </div>

                        )
                    )}

                </div>

            </div>

        );

    }

    // =========================
    // CURRENT QUESTION
    // =========================



    // =========================
    // PRACTICE QUESTION SCREEN
    // =========================

    return (

        <div className="practice-page">

            <button
                onClick={() => {

                    const confirmQuit = window.confirm(
                        "Are you sure you want to quit this test?"
                    );

                    if (confirmQuit) {
                        navigate(-1);
                    }

                }}
                className="mb-5 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
            >
                ← Back
            </button>


            <h1>
                Practice Questions
            </h1>


            <div className="practice-card">


                {/* QUESTION NUMBER */}

                <p className="question-number">

                    Question {currentIndex + 1} of{" "}
                    {questions.length}

                </p>

                {/* INTERVIEW TIMER */}

                <div
    className={`interview-timer ${
        timeLeft <= 5
            ? "timer-red"
            : timeLeft <= 10
            ? "timer-orange"
            : "timer-green"
    }`}
>
    ⏱️ Time Remaining: {timeLeft} seconds
</div>


{timeLeft === 0 && (
    <div className="time-up-message">
        ⏰ Time's up! Please move to the next question.
    </div>
)}

                {/* QUESTION */}

                <h2>

                    {currentQuestion.question}

                </h2>


                {/* VOICE ASSISTANT */}

                <div className="voice-controls">


                    {/* SPEAK QUESTION */}

                    <button
                        type="button"
                        onClick={speakQuestion}
                    >
                        🔊 Speak Question
                    </button>


                    {/* START MICROPHONE */}

    <button
    type="button"
    onClick={startListening}
    disabled={
        isListening ||
        timeLeft === 0 ||
        timedOutQuestions.includes(currentIndex)
    }
>
                        🎤 {isListening
                            ? "Listening..."
                            : "Start Speaking"}
                    </button>


                    {/* STOP MICROPHONE */}

                    {isListening && (

                        <button
                            type="button"
                            onClick={stopListening}
                        >
                            ⏹ Stop
                        </button>

                    )}


                    {/* VOICE ERROR */}

                    {voiceError && (

                        <p style={{ color: "red" }}>
                            {voiceError}
                        </p>

                    )}

                </div>


                {/* DIFFICULTY */}

                <p className="difficulty">

                    Difficulty:{" "}
                    {currentQuestion.question_type}

                </p>


                {/* SUBJECT */}

                <p className="subject">

                    Subject:{" "}
                    {currentQuestion.subject}

                </p>


                {/* ANSWER BOX */}

                <div className="answer-box">

                    <h3>
                        Your Answer
                    </h3>


                    <textarea

                        value={
                            studentAnswers[
                                currentQuestion.id
                            ] || ""
                        }

                       disabled={timeLeft === 0 || timedOutQuestions.includes(currentIndex)}

                        onChange={(e) => {

                            setStudentAnswers({

                                ...studentAnswers,

                                [currentQuestion.id]:
                                    e.target.value

                            });

                        }}

                        placeholder="Write your answer here..."

                        rows="6"

                    />

                </div>


                {/* BUTTONS */}

                <div className="practice-buttons">


                    {/* PREVIOUS */}

                    <button

                        disabled={
                            currentIndex === 0
                        }

                        onClick={() => {

                            setCurrentIndex(
                                currentIndex - 1
                            );

                        }}

                    >

                        Previous

                    </button>


                    {/* NEXT / SUBMIT */}

                    {currentIndex <
                    questions.length - 1 ? (

                        <button

                            onClick={() => {

                                setCurrentIndex(
                                    currentIndex + 1
                                );

                            }}

                        >

                            Next

                        </button>

                    ) : (

                        <button

                            className="submit-test-btn"

                            onClick={async () => {

    try {

        setAnalysisLoading(true);
        setAiAnalysis(null);

        const answers = questions.map(
            (question, index) => ({

                questionId: question.id,

                studentAnswer: timedOutQuestions.includes(index)
                    ? ""
                    : studentAnswers[question.id] || ""

            })
        );

        const username = sessionStorage.getItem("username");

        // SUBMIT TEST + AI ANALYSIS
        const response = await API.post(
            "/questions/practice/submit",
            {
                username: username,
                subject: selectedSubject,
                difficulty: selectedDifficulty,
                answers: answers
            }
        );

        // SAVE TEST RESULT
        setResult(response.data);
        setShowResult(false);
        setSpokenAnswers({});

        // GET AI ANALYSIS DIRECTLY FROM BACKEND
        const receivedAI =
    response.data.aiAnalysis ||
    response.data.analysis ||
    null;

setAiAnalysis(
    receivedAI?.analysis || receivedAI || null
);

        console.log("AI Analysis:", response.data.aiAnalysis);
        console.log("Demo Mode:", response.data.demoMode);

    }
    catch (error) {

        console.log(error);

        alert("Failed to submit test.");

    }
    finally {

        setAnalysisLoading(false);

    }

}}
                        >

                            Submit Test

                        </button>

                    )}

                </div>

            </div>

        </div>

    );

}

export default PracticeQuestions;