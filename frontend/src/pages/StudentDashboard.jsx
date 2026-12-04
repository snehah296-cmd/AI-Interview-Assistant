
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

import {
    FaBook,
    FaUserGraduate,
    FaChartLine,
    FaSignOutAlt,
    FaQuestionCircle,
    FaHistory
} from "react-icons/fa";

function StudentDashboard() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem("username");

    const [totalQuestions, setTotalQuestions] = useState(0);
    const [easyQuestions, setEasyQuestions] = useState(0);

    const [mediumQuestions, setMediumQuestions] = useState(0);

    const [hardQuestions, setHardQuestions] = useState(0);

   useEffect(() => {

    const fetchQuestions = async () => {

        try {

            const response = await API.get("/questions");

            const questions = response.data;

            setTotalQuestions(questions.length);

            setEasyQuestions(
                questions.filter(
                    (item) => item.question_type === "Easy"
                ).length
            );

            setMediumQuestions(
                questions.filter(
                    (item) => item.question_type === "Medium"
                ).length
            );

            setHardQuestions(
                questions.filter(
                    (item) => item.question_type === "Hard"
                ).length
            );

        }

        catch (error) {

            console.log(error);

        }

    };

    fetchQuestions();

}, []);



    //const username = localStorage.getItem("username");

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    

    return (

        <div className="student-dashboard">

            <div className="top-bar">
<h1 className="text-4xl md:text-5xl font-bold text-gray-800">
  Welcome, {username} 👋
</h1>
                <button

                    className="logout-btn"

                    onClick={logout}

                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

            <div className="card-container">

             <div className="card">

                <FaQuestionCircle size={35} />

                <h1>{totalQuestions}</h1>

                <h3>Total Questions</h3>

            </div>

            <div
            className="card"
            onClick={() => navigate("/practice")}>
              
              <FaBook size={35} />
              <h1>{totalQuestions}</h1>
              <h3>Practice Questions</h3>

            </div>
            <div className="card"
                onClick={() => navigate("/test-history")}>

            <FaHistory size={35} />

            <h1>📊</h1>

            <h3>Test History</h3>

            </div>
            
            <div className="card">

              <FaBook size={35} />

              <h1>{easyQuestions}</h1>

              <h3>Easy Questions</h3>

          </div>

          <div className="card">

            <FaBook size={35} />

            <h1>{mediumQuestions}</h1>

            <h3>Medium Questions</h3>

          </div>

<div className="card">

    <FaBook size={35} />

    <h1>{hardQuestions}</h1>

    <h3>Hard Questions</h3>

</div>

            </div>

        </div>

    );

}

export default StudentDashboard;
