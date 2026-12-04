import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ViewQuestion() {

  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [searchSubject, setSearchSubject] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [message, setMessage] = useState("");
  const username = sessionStorage.getItem("username");

  console.log(username);


  const navigate = useNavigate();
  // Fetch Questions
  const fetchQuestions = async () => {
    try {
      // const response = await API.get("/questions");
      // setQuestions(response.data);
      // setFilteredQuestions(response.data);
      const response = await API.get("/questions");

console.log("QUESTIONS FROM API:", response.data);

setQuestions(response.data);
setFilteredQuestions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  // Search Subject
  const handleSubjectSearch = (value) => {
    setSearchSubject(value);

    if (value.trim() === "") {
      setSuggestions([]);
      setFilteredQuestions(questions);
      return;
    }

    const result = questions.filter((item) =>
      item.subject.toLowerCase().includes(value.toLowerCase())
    );

    const subjectList = [...new Set(result.map((item) => item.subject))];

    setSuggestions(subjectList);
    setFilteredQuestions(result);
  };

  // Select Subject
  const selectSubject = (subject) => {
    setSearchSubject(subject);

    const filtered = questions.filter(
      (item) => item.subject.toLowerCase() === subject.toLowerCase()
    );

    setFilteredQuestions(filtered);
    setSuggestions([]);
  };

  // Delete Question
  const deleteQuestion = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/questions/${id}`);

      setMessage("Question deleted successfully");

      fetchQuestions();

      setTimeout(() => {
        setMessage("");
      }, 5000);
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // Export Excel
  const exportExcel = () => {
    if (searchSubject === "") {
      alert("Please select a subject");
      return;
    }

    window.open(
      `http://localhost:5000/api/questions/export-subject/${searchSubject}`,
      "_blank"
    );
  };


    return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">
  View Questions - {username}
  </h1>

      <h1 className="text-3xl font-bold mb-6 text-center">
        View Questions
      </h1>

      {message && (
        <div className="bg-green-600 text-white p-3 rounded-lg text-center mb-5">
          {message}
        </div>
      )}

      <div className="flex justify-center gap-4 mb-6 relative">

        <div>

          <input
            type="text"
            placeholder="Search Subject"
            value={searchSubject}
            onChange={(e) => handleSubjectSearch(e.target.value)}
            className="border p-3 rounded-lg w-64"
          />

          {suggestions.length > 0 && (
            <div className="absolute bg-white border rounded-md shadow-lg w-64 mt-1 z-10">

              {suggestions.map((item) => (

                <div
                  key={item}
                  onClick={() => selectSubject(item)}
                  className="p-2 cursor-pointer hover:bg-gray-200"
                >
                  {item}
                </div>

              ))}

            </div>
          )}

        </div>

        <button
          onClick={() => handleSubjectSearch(searchSubject)}
          className="bg-gray-800 text-white px-5 py-3 rounded-lg"
        >
          Search
        </button>

        <button
          onClick={exportExcel}
          className="bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          Move To Excel
        </button>

      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-800 text-white">

              <th className="border p-3">ID</th>

              <th className="border p-3">Question</th>

              <th className="border p-3">Answer</th>

              <th className="border p-3">Type</th>

              <th className="border p-3">Subject</th>

              <th className="border p-3">Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredQuestions.map((item) => (

              <tr key={item.id}>

                <td className="border p-3 text-center">
                  {item.id}
                </td>

                <td className="border p-3">
                  {item.question}
                </td>

                <td className="border p-3">
                  {item.answer}
                </td>

                <td className="border p-3 text-center">
                  {item.question_type}
                </td>

                <td className="border p-3">
                  {item.subject}
                </td>

                <td className="border p-3 text-center">

                  <button
onClick={() => navigate(`/admin-dashboard/edit/${item.id}`)}
className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded mr-2"
>
Edit
</button>



                  <button
                    onClick={() => deleteQuestion(item.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );

}

export default ViewQuestion;