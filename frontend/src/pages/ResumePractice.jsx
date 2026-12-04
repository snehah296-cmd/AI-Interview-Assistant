
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function ResumePractice() {


    const navigate = useNavigate();

    

    const [resume, setResume] = useState(null);
    const [uploadedFile, setUploadedFile] = useState(null);

    const [uploading, setUploading] = useState(false);
    const [scanning, setScanning] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");
    const [resumeText, setResumeText] = useState("");
    const [skills, setSkills] = useState([]);
    const [selectedSkill, setSelectedSkill] = useState("");
    const [selectedDifficulty, setSelectedDifficulty] = useState("");
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);
    const [messageType, setMessageType] = useState("");


    // ===============================
    // SELECT RESUME
    // ===============================

    const handleFileChange = (e) => {

        const file = e.target.files[0];

        if (file) {

            setResume(file);
            setUploadedFile(null);
            setResumeText("");
            setSuccessMessage("");

        }

    };


    // ===============================
    // UPLOAD RESUME
    // ===============================

    const handleUpload = async () => {

        if (!resume) {

            setSuccessMessage(
                "Please select your resume first."
            );

            return;

        }

        try {

            setUploading(true);
            setSuccessMessage("");

            const formData = new FormData();

            formData.append(
                "resume",
                resume
            );


            const response = await API.post(
                "/resume/upload",
                formData
            );


            console.log(
                "Upload Response:",
                response.data
            );


            // Save uploaded file information

            setUploadedFile(
                response.data.file
            );


setMessageType("success");

setSuccessMessage(
    "Resume uploaded successfully!"
);

            setTimeout(() => {

                setSuccessMessage("");

            }, 3000);


        }

        catch (error) {

            console.log(
                "Resume Upload Error:",
                error
            );


            if (error.response) {

                setMessageType("error");

setSuccessMessage(
    error.response.data.message ||
    "Resume upload failed."
);

            }

            else {

                setMessageType("error");

setSuccessMessage(
    "Server connection failed."
);
            }

        }

        finally {

            setUploading(false);

        }

    };


    // ===============================
    // SCAN RESUME
    // ===============================

    const handleScan = async () => {

        if (!uploadedFile) {

            setSuccessMessage(
                "Please upload your resume first."
            );

            return;

        }


        try {

            setScanning(true);
            setSuccessMessage("");
            setResumeText("");


            const response = await API.post(
                "/resume/scan",
                {
                    filename:
                        uploadedFile.filename
                }
            );


            console.log(
                "Scan Response:",
                response.data
            );


            setResumeText(
                response.data.text
            );

            setSkills(
                response.data.skills
            );


            setSuccessMessage(
                "Resume scanned successfully!"
            );


            setTimeout(() => {

                setSuccessMessage("");

            }, 3000);

        }

        catch (error) {

            console.log(
                "Resume Scan Error:",
                error
            );


            if (error.response) {

                setSuccessMessage(
                    error.response.data.message ||
                    "Resume scanning failed."
                );

            }

            else {

                setSuccessMessage(
                    "Server connection failed."
                );

            }

        }

        finally {

            setScanning(false);

        }

    };


    return (

        <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center p-6">


            <div className="bg-gray-800 p-8 rounded-xl w-full max-w-3xl text-center">

                
<button
    onClick={() => {
        const confirmQuit = window.confirm(
            "Are you sure you want to quit resume practice?"
        );

        if (confirmQuit) {
            navigate(-1);
        }
    }}
    className="mb-5 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
>
    ← Back
</button>


                {/* TITLE */}

                <h1 className="text-3xl font-bold mb-4">

                    Resume Based Practice 📄

                </h1>


                <p className="text-gray-300 mb-8">

                    Upload your resume and we will identify
                    your skills to create personalized
                    interview questions.

                </p>


                {/* SUCCESS MESSAGE */}

            {successMessage && (

    <div
        className={`text-white px-4 py-3 rounded-lg mb-5 ${
            messageType === "success"
                ? "bg-green-600"
                : "bg-red-600"
        }`}
    >

        {messageType === "success" ? "✅" : "❌"}{" "}
        {successMessage}

    </div>

)}


                {/* UPLOAD BOX */}

                <div className="border-2 border-dashed border-gray-500 rounded-xl p-10">


                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="mb-5"
                    />


                    {/* SELECTED FILE */}

                    {resume && (

                        <p className="text-green-400 mb-4">

                            Selected: {resume.name}

                        </p>

                    )}


                    {/* UPLOAD BUTTON */}

                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="bg-gray-600 hover:bg-gray-500 px-6 py-3 rounded-lg mr-3"
                    >

                        {uploading
                            ? "Uploading..."
                            : "Upload Resume"
                        }

                    </button>


                    {/* SCAN BUTTON */}

                    {uploadedFile && (

                        <button
                            onClick={handleScan}
                            disabled={scanning}
                            className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg"
                        >

                            {scanning
                                ? "Scanning..."
                                : "Scan Resume"
                            }

                        </button>

                    )}

                </div>


                {/* RESUME TEXT */}

                {resumeText && (

                    <div className="mt-8 text-left">

                        <h2 className="text-2xl font-bold mb-4">

                            Resume Content

                        </h2>


                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-5 max-h-96 overflow-y-auto">

                            <pre className="whitespace-pre-wrap text-gray-300">

                                {resumeText}

                            </pre>

                        </div>

                    </div>

                )}

{skills.length > 0 && (

    <div className="mt-8 text-left">

        <h2 className="text-2xl font-bold mb-4">
            Skills Found 🎯
        </h2>

        <div className="flex flex-wrap gap-3">

            {skills.map((skill, index) => (

                <button
                    key={index}
                    onClick={() => setSelectedSkill(skill)}
                    className={`px-4 py-2 rounded-lg ${
                        selectedSkill === skill
                            ? "bg-green-600"
                            : "bg-gray-700 hover:bg-gray-600"
                    }`}
                >
                    {skill}
                </button>

            ))}

        </div>

    </div>

)}

{selectedSkill && (

    <div className="mt-6 bg-gray-700 p-4 rounded-lg">

        <p className="text-lg">
            Selected Skill:
            <span className="font-bold text-green-400 ml-2">
                {selectedSkill}
            </span>
        </p>

    </div>

)}

{selectedSkill && (

    <div className="mt-6 text-left">

        <h2 className="text-2xl font-bold mb-4">
            Choose Difficulty
        </h2>

        <div className="flex flex-wrap gap-3">

            <button
                onClick={() => setSelectedDifficulty("Easy")}
                className={`px-4 py-2 rounded-lg ${
                    selectedDifficulty === "Easy"
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                Easy
            </button>

            <button
                onClick={() => setSelectedDifficulty("Medium")}
                className={`px-4 py-2 rounded-lg ${
                    selectedDifficulty === "Medium"
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                Medium
            </button>

            <button
                onClick={() => setSelectedDifficulty("Hard")}
                className={`px-4 py-2 rounded-lg ${
                    selectedDifficulty === "Hard"
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                Hard
            </button>

            <button
                onClick={() => setSelectedDifficulty("All Levels")}
                className={`px-4 py-2 rounded-lg ${
                    selectedDifficulty === "All Levels"
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                All Levels
            </button>

        </div>

    </div>

)}


{selectedDifficulty && (

    <div className="mt-6 text-left">

        <h2 className="text-2xl font-bold mb-4">
            Number of Questions
        </h2>

        <div className="flex flex-wrap gap-3">

            <button
                onClick={() => setNumberOfQuestions(5)}
                className={`px-4 py-2 rounded-lg ${
                    numberOfQuestions === 5
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                5
            </button>

            <button
                onClick={() => setNumberOfQuestions(10)}
                className={`px-4 py-2 rounded-lg ${
                    numberOfQuestions === 10
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                10
            </button>

            <button
                onClick={() => setNumberOfQuestions(15)}
                className={`px-4 py-2 rounded-lg ${
                    numberOfQuestions === 15
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                15
            </button>

            <button
                onClick={() => setNumberOfQuestions(20)}
                className={`px-4 py-2 rounded-lg ${
                    numberOfQuestions === 20
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
                20
            </button>

        </div>

    </div>

)}

{selectedSkill && selectedDifficulty && numberOfQuestions && (

    <div className="mt-8">

        <button
            onClick={() => {

                navigate("/practice", {
                    state: {
                        subject: selectedSkill,
                        difficulty: selectedDifficulty,
                        numberOfQuestions: numberOfQuestions
                    }
                });

            }}
            className="bg-green-600 hover:bg-green-500 px-8 py-3 rounded-lg text-lg font-semibold"
        >
            Start Practice 🚀
        </button>

    </div>

)}
            </div>

        </div>

    );

}

export default ResumePractice;

