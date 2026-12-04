import { useNavigate } from "react-router-dom";
import "./PracticeChoice.css";

function PracticeChoice() {

    const navigate = useNavigate();

    return (

        <div className="practice-choice-page">

            <div className="practice-choice-container">

<button
    onClick={() => {
        const confirmQuit = window.confirm(
            "Are you sure you want to go back to the dashboard?"
        );

        if (confirmQuit) {
            navigate("/");
        }
    }}
    className="mb-6 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
>
    ← Back to Dashboard
</button>
                <h1>
                    Welcome to Interview Practice 👋
                </h1>

                <p className="practice-subtitle">
                    Choose how you want to prepare for your interview.
                </p>


                <div className="practice-options">


                    {/* Resume Based Practice */}

                    <div className="practice-option">

                        <div className="option-icon">
                            📄
                        </div>

                        <h2>
                            Practice from My Resume
                        </h2>

                        <p>
                            Upload your resume and get interview
                            questions based on your skills and experience.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/resume-practice")
                            }
                        >
                            Upload Resume
                        </button>

                    </div>



                    {/* Normal Practice */}

                    <div className="practice-option">

                        <div className="option-icon">
                            🎯
                        </div>

                        <h2>
                            Normal Practice
                        </h2>

                        <p>
                            Choose a subject, difficulty level and
                            number of questions yourself.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/practice")
                            }
                        >
                            Start Practice
                        </button>

                    </div>

                    <div className="practice-option">
    <div className="option-icon">📊</div>

    <h2>Test History</h2>

    <p>
        View your previous practice tests,
        scores and performance results.
    </p>

    <button onClick={() => navigate("/test-history")}>
        View History
    </button>
</div>


                </div>

            </div>

        </div>

    );

}

export default PracticeChoice;