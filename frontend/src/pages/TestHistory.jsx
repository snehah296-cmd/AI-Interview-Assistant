
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./TestHistory.css";

function TestHistory() {

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAnalysis, setSelectedAnalysis] = useState(null);

    const navigate = useNavigate();

    // ========================================
    // FETCH TEST HISTORY
    // ========================================

    useEffect(() => {

        const fetchHistory = async () => {

            try {

                const username =
                    sessionStorage.getItem("username") ||
                    localStorage.getItem("username");

                if (!username) {
                    setHistory([]);
                    return;
                }

                const response = await API.get(
                    "/questions/practice/history",
                    {
                        params: {
                            username: username
                        }
                    }
                );

                setHistory(response.data);

            }
            catch (error) {

                console.log("Fetch History Error:", error);

            }
            finally {

                setLoading(false);

            }

        };

        fetchHistory();

    }, []);


    // ========================================
    // PARSE AI ANALYSIS
    // ========================================

    const openAnalysis = (analysis) => {

        if (!analysis) {
            return;
        }

        try {

            // JSONB usually returns an object
            // but handle string also

            const parsedAnalysis =
                typeof analysis === "string"
                    ? JSON.parse(analysis)
                    : analysis;

            setSelectedAnalysis(parsedAnalysis);

        }
        catch (error) {

            console.log("Analysis Parsing Error:", error);

            setSelectedAnalysis({
                overallAnalysis: "Unable to display AI analysis.",
                strongAreas: [],
                weakAreas: [],
                improvementSuggestions: [],
                interviewTips: []
            });

        }

    };


    // ========================================
    // CLOSE ANALYSIS MODAL
    // ========================================

    const closeAnalysis = () => {

        setSelectedAnalysis(null);

    };


    // ========================================
    // DISPLAY LIST ITEMS
    // ========================================

    const renderList = (items) => {

        if (!items) {
            return <p>No information available.</p>;
        }

        if (typeof items === "string") {

            return <p>{items}</p>;

        }

        if (!Array.isArray(items)) {

            return <p>{JSON.stringify(items)}</p>;

        }

        if (items.length === 0) {

            return <p>No information available.</p>;

        }

        return (

            <ul className="analysis-list">

                {items.map((item, index) => (

                    <li key={index}>
                        {typeof item === "string"
                            ? item
                            : JSON.stringify(item)}
                    </li>

                ))}

            </ul>

        );

    };


    // ========================================
    // LOADING SCREEN
    // ========================================

    if (loading) {

        return (

            <div className="history-page">

                <h1>Test History</h1>

                <p>Loading test history...</p>

            </div>

        );

    }


    // ========================================
    // MAIN PAGE
    // ========================================

    return (

        <div className="history-page">

            <button
                onClick={() => navigate("/practice-choice")}
                className="history-back-button"
            >
                ← Back
            </button>


            <h1>
                Test History 📊
            </h1>


            {history.length === 0 ? (

                <div className="history-empty">

                    <h2>
                        No Test History
                    </h2>

                    <p>
                        You haven't attempted any tests yet.
                    </p>

                </div>

            ) : (

                <div className="history-table-container">

                    <table className="history-table">

                        <thead>

                            <tr>

                                <th>#</th>

                                <th>Subject</th>

                                <th>Difficulty</th>

                                <th>Total</th>

                                <th>Correct</th>

                                <th>Wrong</th>

                                <th>Percentage</th>

                                <th>Date</th>

                                <th>AI Analysis</th>

                            </tr>

                        </thead>


                        <tbody>

                            {history.map((test, index) => (

                                <tr key={test.id}>

                                    <td>
                                        {index + 1}
                                    </td>

                                    <td>
                                        {test.subject}
                                    </td>

                                    <td>
                                        {test.difficulty}
                                    </td>

                                    <td>
                                        {test.total_questions}
                                    </td>

                                    <td>
                                        {test.correct_answers}
                                    </td>

                                    <td>
                                        {test.wrong_answers}
                                    </td>

                                    <td>
                                        {test.percentage}%
                                    </td>

                                    <td>
                                        {new Date(
                                            test.test_date
                                        ).toLocaleString()}
                                    </td>

                                    <td>

                                        {test.ai_analysis ? (

                                            <button
                                                className="analysis-view-button"
                                                onClick={() =>
                                                    openAnalysis(
                                                        test.ai_analysis
                                                    )
                                                }
                                            >
                                                View Analysis
                                            </button>

                                        ) : (

                                            <span className="analysis-unavailable">
                                                Not Available
                                            </span>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}


            {/* ========================================
                AI ANALYSIS MODAL
            ======================================== */}

            {selectedAnalysis && (

                <div
                    className="analysis-modal-overlay"
                    onClick={closeAnalysis}
                >

                    <div
                        className="analysis-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="analysis-modal-header">

                            <h2>
                                🤖 AI Test Analysis
                            </h2>

                            <button
                                className="analysis-close-button"
                                onClick={closeAnalysis}
                            >
                                ✕
                            </button>

                        </div>


                        <div className="analysis-modal-body">


                            {/* OVERALL ANALYSIS */}

                            <section className="analysis-section">

                                <h3>
                                    📊 Overall Analysis
                                </h3>

                                <p>
                                    {selectedAnalysis.overallAnalysis ||
                                     "No overall analysis available."}
                                </p>

                            </section>


                            {/* STRONG AREAS */}

                            <section className="analysis-section">

                                <h3>
                                    🟢 Strong Areas
                                </h3>

                                {renderList(
                                    selectedAnalysis.strongAreas
                                )}

                            </section>


                            {/* WEAK AREAS */}

                            <section className="analysis-section">

                                <h3>
                                    🔴 Weak Areas
                                </h3>

                                {renderList(
                                    selectedAnalysis.weakAreas
                                )}

                            </section>


                            {/* IMPROVEMENT SUGGESTIONS */}

                            <section className="analysis-section">

                                <h3>
                                    💡 Improvement Suggestions
                                </h3>

                                {renderList(
                                    selectedAnalysis.improvementSuggestions
                                )}

                            </section>


                            {/* INTERVIEW TIPS */}

                            <section className="analysis-section">

                                <h3>
                                    🎯 Interview Tips
                                </h3>

                                {renderList(
                                    selectedAnalysis.interviewTips
                                )}

                            </section>


                        </div>


                        <div className="analysis-modal-footer">

                            <button
                                className="analysis-done-button"
                                onClick={closeAnalysis}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default TestHistory;
