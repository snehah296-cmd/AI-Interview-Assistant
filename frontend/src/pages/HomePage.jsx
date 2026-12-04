
import { useState } from "react";
import LoginModal from "../components/LoginModal";

function Home() {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">

      {/* Hero Section */}

      <div className="flex items-center justify-center px-6 py-16">

        <div className="max-w-5xl w-full text-center">

          {/* Small Badge */}

          <div className="inline-block mb-6">

            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
              🚀 Prepare Smarter. Interview Better.
            </span>

          </div>


          {/* Main Heading */}

  <h1 className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight">

  AI Interview

  <span className="text-blue-600">
    {" "}Assistant
  </span>

</h1>


          {/* Description */}

          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">

            Prepare for technical interviews with AI-powered answer evaluation,
voice-based practice, resume skill analysis, personalized feedback
and performance tracking.
          </p>


          {/* Features */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

            {/* Card 1 */}

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="text-4xl mb-3">
                📚
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Practice Questions
              </h3>

              <p className="text-slate-500 mt-2">
                Practice interview questions organized by subject.
              </p>

            </div>


            {/* Card 2 */}

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="text-4xl mb-3">
                🎯
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Improve Your Skills
              </h3>

              <p className="text-slate-500 mt-2">
                Learn from answers and improve your technical knowledge.
              </p>

            </div>


            {/* Card 3 */}

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="text-4xl mb-3">
                💼
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Crack Interviews
              </h3>

              <p className="text-slate-500 mt-2">
                Build confidence and get ready for your next interview.
              </p>

            </div>

          </div>


          {/* Get Started Button */}

          <div className="mt-12">

            <button

              onClick={() => setShowLogin(true)}

              className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-12 py-5 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"

            >

              Get Started →

            </button>

          </div>


          {/* Bottom Text */}

          <p className="mt-5 text-sm text-slate-500">

            Login to access your interview preparation dashboard

          </p>

        </div>

      </div>


      {/* Login Modal */}

      {showLogin && (

        <LoginModal

          closeModal={() => setShowLogin(false)}

        />

      )}

    </div>
  );
}

export default Home;