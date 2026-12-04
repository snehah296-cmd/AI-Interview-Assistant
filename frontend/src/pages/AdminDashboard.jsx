import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import AddQuestion from "./AddQuestions";
import ViewQuestion from "./ViewQuestions";
import PracticeQuestions from "./PracticeQuestions";


function AdminDashboard() {

  return (

    <div className="min-h-screen flex flex-col">

      {/* Admin Navbar */}
      <Navbar />

      {/* Admin Body */}

      <div className="flex flex-1">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}

        <main className="flex-1 bg-gray-100 p-8">

          <Routes>

            <Route
              path="/"
              element={<AddQuestion />}
            />

            <Route
              path="/view"
              element={<ViewQuestion />}
            />

            <Route
              path="/practice"
              element={<PracticeQuestions />}
            />

            <Route
              path="/edit/:id"
              element={<AddQuestion />}
            />

          </Routes>

        </main>

      </div>

    </div>

  );

}


export default AdminDashboard;