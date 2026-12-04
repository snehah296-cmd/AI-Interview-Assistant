import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";


function AddQuestion() {

  const { id } = useParams();

const [isEdit, setIsEdit] = useState(false);

const [message, setMessage] = useState("");

  const [questionData, setQuestionData] = useState({

    question: "",
    answer: "",
    question_type: "Easy",
    subject: ""

  });



  const handleChange = (e) => {

    setQuestionData({

      ...questionData,
      [e.target.name]: e.target.value

    });

  };

  useEffect(() => {

  if(id){

    setIsEdit(true);

    fetchQuestion();

  }

},[id]);


const fetchQuestion = async()=>{

  try{

    const response = await API.get(`/questions/${id}`);

    setQuestionData(response.data);

  }
  catch(error){

    console.log(error);

  }

};


  const handleSave = async () => {

try{

if(isEdit){

  await API.put(
    `/questions/${id}`,
    questionData
  );


  setMessage("Question updated successfully");


  // Clear form after update
  setQuestionData({

    question: "",
    answer: "",
    question_type: "Easy",
    subject: ""

  });


  setIsEdit(false);



}
else{


  await API.post(
    "/questions",
    questionData
  );


  setMessage("Question saved successfully");


}



setTimeout(()=>{

  setMessage("");

},5000);



}

catch(error){

console.log(error);

}


};


  return (


  <div className="flex justify-center">


    <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl">


      {message && (

        <div className="bg-green-600 text-white p-3 rounded-lg text-center mb-5">

          {message}

        </div>

      )}


      <h1 className="text-3xl font-bold text-center mb-8">
        {isEdit ? "Edit Question" : "Add Question"}
      </h1>



        {/* Question */}

        <label className="block font-semibold mb-2">
          Question
        </label>


        <textarea

          name="question"

          value={questionData.question}

          onChange={handleChange}

          placeholder="Enter your question"

          rows="3"

          className="w-full border rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-400"

        />



        {/* Answer */}

        <label className="block font-semibold mb-2">
          Answer
        </label>


        <textarea

          name="answer"

          value={questionData.answer}

          onChange={handleChange}

          placeholder="Enter answer"

          rows="5"

          className="w-full border rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-400"

        />



        {/* Question Type */}

        <label className="block font-semibold mb-2">
          Question Type
        </label>


        <select

          name="question_type"

          value={questionData.question_type}

          onChange={handleChange}

          className="w-full border rounded-lg p-3 mb-5"

        >

          <option value="Easy">
            Easy
          </option>


          <option value="Medium">
            Medium
          </option>


          <option value="Hard">
            Hard
          </option>


        </select>



        {/* Subject */}

        <label className="block font-semibold mb-2">
          Subject
        </label>


        <input

          type="text"

          name="subject"

          value={questionData.subject}

          onChange={handleChange}

          placeholder="Enter subject"

          className="w-full border rounded-lg p-3 mb-6"

        />



        {/* Save Button */}

        <div className="flex justify-center">


          <button

            onClick={handleSave}

            className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-black"

          >

            {isEdit ? "Update Question" : "Save Question"}

          </button>


        </div>


      </div>


    </div>

  );

}


export default AddQuestion;