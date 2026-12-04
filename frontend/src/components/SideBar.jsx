import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-gradient-to-b from-gray-800 to-gray-950 text-white min-h-full shadow-xl">

      {/* Sidebar Heading */}
      <div className="text-center py-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold">
          Interview Preparation
        </h2>
      </div>

      {/* Sidebar Menu */}
      <nav className="mt-6 flex flex-col gap-2">

        {/* Add Question */}
        <NavLink
          to="/admin-dashboard"
          className={({ isActive }) =>
            `px-6 py-4 text-lg transition-all duration-300 ${
              isActive
                ? "bg-gray-700 border-l-4 border-blue-400"
                : "hover:bg-gray-700"
            }`
          }
        >
          📝 Add Question
        </NavLink>

        {/* View Questions */}
        <NavLink
          to="/admin-dashboard/view"
          className={({ isActive }) =>
            `px-6 py-4 text-lg transition-all duration-300 ${
              isActive
                ? "bg-gray-700 border-l-4 border-blue-400"
                : "hover:bg-gray-700"
            }`
          }
        >
          📋 View Questions
        </NavLink>

      </nav>
    </div>
  );
}

export default Sidebar;

// import { NavLink } from "react-router-dom";

// function Sidebar() {
//   return (
//     <div className="w-64 bg-gradient-to-b from-gray-800 to-gray-950 text-white min-h-full shadow-xl">

//       {/* Sidebar Heading */}
//       <div className="text-center py-6 border-b border-gray-700">

//         <h2 className="text-2xl font-bold">
//           Interview Preparation
//         </h2>

//       </div>


//       {/* Sidebar Menu */}
//       <nav className="mt-6 flex flex-col gap-2">

//         {/* Add Question */}
//         <NavLink
//           to="/"
//           className={({ isActive }) =>
//             `px-6 py-4 text-lg transition-all duration-300 ${
//               isActive
//                 ? "bg-gray-700 border-l-4 border-blue-400"
//                 : "hover:bg-gray-700"
//             }`
//           }
//         >
//           📝 Add Question
//         </NavLink>


//         {/* View Question */}
//         <NavLink
//   to="/admin-dashboard/view"
//           className={({ isActive }) =>
//             `px-6 py-4 text-lg transition-all duration-300 ${
//               isActive
//                 ? "bg-gray-700 border-l-4 border-blue-400"
//                 : "hover:bg-gray-700"
//             }`
//           }
//         >
//           📋 View Questions
//         </NavLink>


//       </nav>

//     </div>
//   );
// }

// export default Sidebar;