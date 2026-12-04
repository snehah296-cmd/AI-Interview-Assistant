
import { useState } from "react";
import API from "../services/api";

function RegisterModal({ closeModal }) {

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    usertype: "Student"
  });

  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Password validation rules
  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: userData.password.length >= 8
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(userData.password)
    },
    {
      label: "One lowercase letter (a-z)",
      valid: /[a-z]/.test(userData.password)
    },
    {
      label: "One number (0-9)",
      valid: /[0-9]/.test(userData.password)
    },
    {
      label: "One special character (@#$! etc.)",
      valid: /[^A-Za-z0-9\s]/.test(userData.password)
    }
  ];

  // Check whether all password rules are satisfied
  const isPasswordValid = passwordRules.every(
    (rule) => rule.valid
  );

  // Email validation
const emailRegex = /^[A-Za-z0-9_%+-](?:[A-Za-z0-9._%+-]*[A-Za-z0-9_%+-])?@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

const isEmailValid =
  emailRegex.test(userData.email) &&
  userData.email.split("@")[0].length >= 3;

  const handleChange = (e) => {

    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });

  };

  const handleRegister = async () => {

    console.log("Register button clicked");
    console.log(userData);

    // Basic validation
    if (
      !userData.username ||
      !userData.email ||
      !userData.password ||
      !userData.usertype
    ) {

      setMessage("Please fill all the fields");
      setShowSuccess(false);

      setTimeout(() => {
        setMessage("");
      }, 5000);

      return;
    }
// Email validation
if (!isEmailValid) {

  setMessage(
    "Please enter a valid email address (e.g., ram12@gmail.com)"
  );

  setShowSuccess(false);

  setTimeout(() => {
    setMessage("");
  }, 5000);

  return;
}

    // Password validation
    if (!isPasswordValid) {

      

      setMessage(
        "Password must satisfy all the requirements"
      );

      setShowSuccess(false);

      setTimeout(() => {
        setMessage("");
      }, 5000);

      return;
    }

    try {

      const response = await API.post(
        "/auth/register",
        userData
      );

      console.log(response.data);

      // Show success notification
      setMessage("Account created successfully!");
      setShowSuccess(true);

      // Hide message after 5 seconds
      setTimeout(() => {
        setMessage("");
        setShowSuccess(false);
      }, 5000);

      // Close modal after 5 seconds
      setTimeout(() => {
        closeModal();
      }, 5000);

    }

    catch (error) {

      console.log("Register Error:", error);

      setMessage(
        error.response?.data?.message ||
        "Registration failed"
      );

      setShowSuccess(false);

      // Hide error message after 5 seconds
      setTimeout(() => {
        setMessage("");
      }, 5000);

    }

  };

  return (

    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

      {/* REGISTRATION NOTIFICATION */}

      {message && (

        <div className="fixed top-6 right-6 z-[100]">

          <div
            className={`w-96 rounded-xl shadow-2xl overflow-hidden ${
              showSuccess
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >

            <div className="p-5">

              <div className="flex items-center gap-4">

                <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center">

                  {showSuccess ? (

                    <span className="text-green-600 text-2xl font-bold">
                      ✓
                    </span>

                  ) : (

                    <span className="text-red-600 text-2xl font-bold">
                      !
                    </span>

                  )}

                </div>

                <div>

                  <h3 className="text-white font-bold text-lg">
                    {showSuccess
                      ? "Registration Complete"
                      : "Registration Failed"
                    }
                  </h3>

                  <p className="text-white text-sm mt-1">
                    {message}
                  </p>

                </div>

              </div>

            </div>

            {/* 5 Second Progress Bar */}

            <div className="h-1 bg-white bg-opacity-30">

              <div
                className="h-1 bg-white animate-[shrink_5s_linear_forwards]"
              ></div>

            </div>

          </div>

        </div>

      )}

      {/* REGISTER MODAL */}

      <div className="bg-white rounded-xl p-8 w-96 shadow-lg max-h-[90vh] overflow-y-auto">

        <h2 className="text-2xl font-bold text-center mb-6">
          Student Register
        </h2>

        {/* Username */}

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={userData.username}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        {/* Email */}

{/* Email */}

<input
  type="email"
  name="email"
  placeholder="Enter email"
  value={userData.email}
  onChange={handleChange}
  className="w-full border p-3 rounded mb-2"
/>

{/* Email Validation Message */}

{userData.email.length > 0 && (

  <p
    className={`text-xs mb-4 ${
      isEmailValid
        ? "text-green-600"
        : "text-red-500"
    }`}
  >
    {isEmailValid
      ? "✓ Valid email format"
      : "✗ Enter a valid email (e.g., ram12@gmail.com)"
    }
  </p>

)}

        {/* Password */}

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={userData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-2"
        />

        {/* Password Requirements */}

        {userData.password.length > 0 && (

          <div className="mb-4 p-3 bg-gray-50 rounded-lg">

            <p className="text-sm font-semibold mb-2">
              Password requirements:
            </p>

            {passwordRules.map((rule, index) => (

              <div
                key={index}
                className="flex items-center gap-2 mb-1"
              >

                <span
                  className={
                    rule.valid
                      ? "text-green-600 font-bold"
                      : "text-red-500 font-bold"
                  }
                >
                  {rule.valid ? "✓" : "✗"}
                </span>

                <span
                  className={`text-xs ${
                    rule.valid
                      ? "text-green-600"
                      : "text-gray-600"
                  }`}
                >
                  {rule.label}
                </span>

              </div>

            ))}

          </div>

        )}

        {/* User Type */}

        <select
          name="usertype"
          value={userData.usertype}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-6"
        >

          <option value="Student">
            Student
          </option>

          <option value="Admin">
            Admin
          </option>

        </select>

        {/* Buttons */}

        <div className="flex justify-between">

          <button
            onClick={closeModal}
            className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleRegister}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
          >
            OK
          </button>

        </div>

      </div>

    </div>

  );

}

export default RegisterModal;
