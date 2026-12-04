import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import RegisterModal from "./RegisterModal";
import LoginModal from "./LoginModal";


function Navbar() {

  const navigate = useNavigate();

  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const [username, setUsername] = useState(
    sessionStorage.getItem("username")
  );

  const [userType, setUserType] = useState(
    sessionStorage.getItem("userType")
  );


  // Check login information
  useEffect(() => {

    const checkUser = () => {

      setUsername(
        sessionStorage.getItem("username")
      );

      setUserType(
        sessionStorage.getItem("userType")
      );

    };

    window.addEventListener(
      "storage",
      checkUser
    );

    return () => {

      window.removeEventListener(
        "storage",
        checkUser
      );

    };

  }, []);


  const handleLogout = () => {

    sessionStorage.removeItem("username");
    sessionStorage.removeItem("userType");

    setUsername(null);
    setUserType(null);

    navigate("/");

  };


  return (

    <>

      <nav className="h-16 bg-gray-900 text-white flex items-center justify-between px-8 shadow-lg">

        {/* Logo */}

        <h1 className="text-2xl font-bold text-blue-400">

          AI Interview Assistant

        </h1>


        {/* BEFORE LOGIN */}

        {!username && (

          <div className="flex gap-4">

            <button
              onClick={() => setShowRegister(true)}
              className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Register
            </button>


            <button
              onClick={() => setShowLogin(true)}
              className="bg-gray-700 px-5 py-2 rounded-lg hover:bg-gray-600"
            >
              Login
            </button>

          </div>

        )}


        {/* AFTER LOGIN */}

        {username && (

          <div className="flex items-center gap-5">

            <div className="text-right">

              <p className="font-semibold">

                {username}

              </p>

              <p className="text-sm text-blue-400">

                {userType}

              </p>

            </div>


            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">

              {username.charAt(0).toUpperCase()}

            </div>


            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>

        )}

      </nav>


      {/* Register Modal */}

      {showRegister && (

        <RegisterModal
          closeModal={() => setShowRegister(false)}
        />

      )}


      {/* Login Modal */}

      {showLogin && (

        <LoginModal
          closeModal={() => {

            setShowLogin(false);

            // Refresh navbar information
            setUsername(
              sessionStorage.getItem("username")
            );

            setUserType(
              sessionStorage.getItem("userType")
            );

          }}
        />

      )}

    </>

  );

}


export default Navbar;