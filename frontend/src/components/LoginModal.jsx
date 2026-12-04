import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function LoginModal({ closeModal }) {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });


  const handleChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });

  };


  const handleLogin = async () => {

    try {

      // Send login data to backend
      const response = await API.post(
        "/auth/login",
        loginData
      );


      console.log("Login Response:", response.data);


      // Get logged-in user
      const user = response.data.user;


      // Store username
      // Store username
sessionStorage.setItem(
  "username",
  user.username
);

localStorage.setItem(
  "username",
  user.username
);


// Store user type
sessionStorage.setItem(
  "userType",
  user.user_type
);

localStorage.setItem(
  "userType",
  user.user_type
);

      // Close login modal
      closeModal();


      // Check user type

      if (user.user_type === "Admin") {

        // Admin login
        navigate("/admin-dashboard");

      }
      else if (user.user_type === "Student") {

    // Student login
    navigate("/practice-choice");

}

      // else if (user.user_type === "Student") {

      //   // Student login
      //   navigate("/student-dashboard", {
      //     state: {
      //       username: user.username
      //     }
      //   });

      // }


    } catch (error) {

      console.log("Login Error:", error);


      if (error.response) {

        alert(
          error.response.data.message ||
          "Login failed"
        );

      }

      else {

        alert("Server connection failed");

      }

    }

  };


  return (

    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">


        <h2 className="text-2xl font-bold text-center mb-6">

          Login

        </h2>


        {/* Username */}

        <input

          type="text"

          name="username"

          placeholder="Enter username"

          value={loginData.username}

          onChange={handleChange}

          className="w-full border p-3 rounded mb-4"

        />


        {/* Password */}

        <input

          type="password"

          name="password"

          placeholder="Enter password"

          value={loginData.password}

          onChange={handleChange}

          className="w-full border p-3 rounded mb-5"

        />


        {/* Buttons */}

        <div className="flex justify-between">


          <button

            onClick={closeModal}

            className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"

          >

            Cancel

          </button>


          <button

            onClick={handleLogin}

            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"

          >

            Login

          </button>


        </div>


      </div>

    </div>

  );

}

export default LoginModal;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";


// function LoginModal({ closeModal }) {

//   const navigate = useNavigate();

//   const [loginData, setLoginData] = useState({
//     username: "",
//     password: ""
//   });


//   const handleChange = (e) => {

//     setLoginData({
//       ...loginData,
//       [e.target.name]: e.target.value
//     });

//   };


//   const handleLogin = async () => {

//     try {

//       const response = await API.post(
//         "/auth/login",
//         loginData
//       );


//       console.log(response.data);


//       // Get logged-in user's information
//       const user = response.data.user;
//       sessionStorage.setItem("username", user.username); //username - user variable name 




//       alert("Login successful");


//       // Close login modal
//       closeModal();


//       // Open Student Dashboard
      
      // navigate("/student-dashboard", {
      //   state: {
      //     username: user.username
      //   }
      // });


//     } catch (error) {

//       console.log("Login Error:", error);

//       if (error.response) {

//         alert(
//           error.response.data.message ||
//           "Login failed"
//         );

//       } else {

//         alert("Server connection failed");

//       }

//     }

//   };


//   return (

//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

//       <div className="bg-white p-8 rounded-xl w-96 shadow-lg">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           Student Login
//         </h2>


//         {/* Username */}

//         <input

//           type="text"

//           name="username"

//           placeholder="Enter username"

//           value={loginData.username}

//           onChange={handleChange}

//           className="w-full border p-3 rounded mb-4"

//         />


//         {/* Password */}

//         <input

//           type="password"

//           name="password"

//           placeholder="Enter password"

//           value={loginData.password}

//           onChange={handleChange}

//           className="w-full border p-3 rounded mb-5"

//         />


//         <div className="flex justify-between">

//           <button

//             onClick={closeModal}

//             className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"

//           >

//             Cancel

//           </button>


//           <button

//             onClick={handleLogin}

//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"

//           >

//             Login

//           </button>

//         </div>

//       </div>

//     </div>

//   );

// }


// export default LoginModal;
