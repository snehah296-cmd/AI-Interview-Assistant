import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import HomePage from "./pages/HomePage";
import StudentDashboard from "./pages/StudentDashboard";
import AddQuestion from "./pages/AddQuestions";
import ViewQuestion from "./pages/ViewQuestions";
import PracticeQuestions from "./pages/PracticeQuestions";
import TestHistory from "./pages/TestHistory";
import PracticeChoice from "./pages/PracticeChoice";
import ResumePractice from "./pages/ResumePractice";

function App() {

  const username = sessionStorage.getItem("username");

  return (

    <Routes>

      {/* ================= HOME PAGE ================= */}

      <Route
        path="/"
        element={
          <>
            <Navbar />
            <HomePage />
          </>
        }
      />


      {/* ================= STUDENT DASHBOARD ================= */}

      <Route
        path="/student-dashboard"
        element={
          <StudentDashboard />
        }
      />

      <Route
    path="/test-history"
    element={<TestHistory />}
/>

      <Route
  path="/practice"
  element={<PracticeQuestions />}

/>

<Route
    path="/practice-choice"
    element={<PracticeChoice />}
/>

<Route
    path="/resume-practice"
    element={<ResumePractice />}
/>

      {/* ================= ADMIN AREA ================= */}

      <Route
        path="/admin-dashboard/*"
        element={

          <div className="flex min-h-screen">

            {/* SIDEBAR */}

            <Sidebar />


            {/* ADMIN MAIN AREA */}

            <main className="flex-1 bg-gray-100 p-8">

              {/* WELCOME MESSAGE */}

              <div className="mb-6">

                <h1 className="text-3xl font-bold text-gray-800">

                  Welcome, {username} 👋

                </h1>

                <p className="text-gray-500 mt-2">

                  Manage your interview preparation questions.

                </p>

              </div>


              {/* EXISTING ADMIN PAGES */}

              <Routes>

                <Route
                  path="/"
                  element={<AddQuestion />}
                />

                <Route
                  path="/view"
                  element={<ViewQuestion />}
                />

                {/* <Route
                  path="/practice"
                  element={<PracticeQuestions />}
                /> */}

                <Route
                  path="/edit/:id"
                  element={<AddQuestion />}
                />

              </Routes>

            </main>

          </div>

        }

      />

    </Routes>

  );

}


export default App;
// import { Routes, Route } from "react-router-dom";
// import PracticeQuestions from "./pages/PracticeQuestions";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import HomePage from "./pages/HomePage";
// import AddQuestion from "./pages/AddQuestions";
// import ViewQuestion from "./pages/ViewQuestions";
// import StudentDashboard from "./pages/StudentDashboard";


// function App() {

//   return (

//     <div className="min-h-screen flex flex-col">

//       <Navbar />

//       <div className="flex flex-1">

//         <Sidebar />

//         <main className="flex-1 bg-gray-100 p-8">

//           <Routes>

//             <Route
//               path="/"
//               element={<AddQuestion />}
//             />

//             <Route
//               path="/view"
//               element={<ViewQuestion />}
//             />

//             <Route
//               path="/edit/:id"
//               element={<AddQuestion />}
//             />

//             <Route
//               path="/student-dashboard"
//               element={<StudentDashboard />}
//             />

//             <Route
//             path="/practice"
//             element={<PracticeQuestions />}
//             />

//           </Routes>

//         </main>

//       </div>

//     </div>

//   );

// }

// export default App;