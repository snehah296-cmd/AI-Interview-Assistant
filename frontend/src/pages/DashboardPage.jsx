import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";

import RegisterModal from "../components/RegisterModal";
import LoginModal from "../components/LoginModal";

function DashboardPage() {

    const [showRegister, setShowRegister] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    return (

        <>

            <Navbar

                onRegisterClick={() => setShowRegister(true)}

                onLoginClick={() => setShowLogin(true)}

            />

            <div className="layout">

                <Sidebar />

                <Dashboard />

            </div>

            {

                showRegister &&

                <RegisterModal

                    onClose={() => setShowRegister(false)}

                />

            }

            {

                showLogin &&

                <LoginModal

                    onClose={() => setShowLogin(false)}

                />

            }

        </>

    );

}

export default DashboardPage;