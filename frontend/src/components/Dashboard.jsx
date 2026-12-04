import { useState } from "react";
//import Toast from "./Toast";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import API from "../services/api";


function Dashboard() {

    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state?.question;
    const [toast, setToast] = useState({

    message: "",

    type: ""

});

    const [question, setQuestion] = useState(
    editData ? editData.question : ""
);
    const [answer, setAnswer] = useState(
    editData ? editData.answer : ""
);
    const [questionType, setQuestionType] = useState(
    editData ? editData.question_type : ""
);
    const [subject, setSubject] = useState(
    editData ? editData.subject : ""
);
    
    

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        if (editData) {

            const response = await API.put(

                `/questions/${editData.id}`,

                {

                    question,

                    answer,

                    question_type: questionType,

                    subject

                }

            );

            setToast({

    message: response.data.message,

    type: "success"

});

setTimeout(() => {

    setToast({

        message: "",

        type: ""

    });

}, 5000);
            //navigate("/questions");

        }
        else {

            const response = await API.post(

                "/questions",

                {

                    question,

                    answer,

                    question_type: questionType,

                    subject

                }

            );

            setToast({

    message: response.data.message,

    type: "success"

});

setTimeout(() => {

    setToast({

        message: "",

        type: ""

    });

}, 5000);
            //navigate("/questions");

        }

        setQuestion("");

        setAnswer("");

        setQuestionType("");

        setSubject("");

    }

    catch (error) {

        console.log(error);

        setToast({

    message: "Failed To Save Question",

    type: "error"

});

setTimeout(() => {

    setToast({

        message: "",

        type: ""

    });

}, 5000);

    }

};

    return (

        <div className="container">
            <Toast

    message={toast.message}

    type={toast.type}

/>

            <h1>Interview Preparation Dashboard</h1>

            <form onSubmit={handleSubmit}>

                <label>Question</label>

                <input
                    type="text"
                    value={question}
                    onChange={(e)=>setQuestion(e.target.value)}
                    placeholder="Enter Question"
                />

                <label>Answer</label>

                <textarea
                    value={answer}
                    onChange={(e)=>setAnswer(e.target.value)}
                    placeholder="Enter Answer"
                />

               <label>Question Type</label>

<select
    value={questionType}
    onChange={(e) => setQuestionType(e.target.value)}
>

    <option value="">Select Difficulty</option>

    <option value="Easy">Easy</option>

    <option value="Medium">Medium</option>

    <option value="Hard">Hard</option>

</select>

                <label>Subject</label>

                <input
                    type="text"
                    value={subject}
                    onChange={(e)=>setSubject(e.target.value)}
                    placeholder="Enter Subject"
                />

              <button type="submit">
    {editData ? "Update Question" : "Save Question"}
</button>


                <button
    type="button"
    onClick={() => navigate("/questions")}
>

    View Questions

</button>

            </form>

        </div>

    )

}

export default Dashboard;