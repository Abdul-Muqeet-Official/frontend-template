// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/SideBar";
// import Topbar from "../components/Topbar";
// import Footer from "../components/Footer";
// import { useState } from "react";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     // <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col">
//     //   {/* Navbar */}
//     //   <header className="flex justify-between items-center px-6 py-4 border-b border-gray-700 shadow-md">
//     //     <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
//     //       Muqeet Dashboard
//     //     </h1>

//     //     <div
//     //       onClick={() => navigate("/profile")}
//     //       className="cursor-pointer hover:scale-110 transition-transform duration-300"
//     //     >
//     //       <img
//     //         src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//     //         alt="User"
//     //         className="w-10 h-10 rounded-full border border-cyan-400 p-1 hover:shadow-[0_0_15px_#06b6d4]"
//     //       />
//     //     </div>
//     //   </header>

//     //   {/* Main Content */}
//     //   <main className="flex-1 p-8">
//     //     <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 shadow-xl">
//     //       <h2 className="text-xl font-semibold mb-4 text-cyan-300">
//     //         Welcome Back 👋
//     //       </h2>
//     //       <p className="text-gray-300 leading-relaxed">
//     //         This is your dashboard. Here you can view your account stats, recent activity,
//     //         and access key features. The design is fully responsive and optimized for
//     //         both mobile and desktop screens.
//     //       </p>
//     //     </div>
//     //   </main>

//     //   {/* Footer */}
//     //   <footer className="text-center py-4 text-gray-500 border-t border-gray-700">
//     //     © {new Date().getFullYear()} Muqeet Inc. All rights reserved.
//     //   </footer>
//     // </div>

//     // <div className="flex bg-gray-950 min-h-screen">
//     //   <Sidebar />
//     //   <div className="flex-1 ml-64 flex flex-col">
//     //     <Topbar />
//     //     <div className="flex-1 p-10 mt-14 text-gray-300">
//     //       <h1 className="text-3xl font-semibold text-cyan-400 mb-4">
//     //         Welcome to Dashboard
//     //       </h1>
//     //       <p>
//     //         Here you can manage your categories, products, sales, and users
//     //         efficiently.
//     //       </p>
//     //     </div>
//     //     <Footer />
//     //   </div>
//     // </div>

//     <header className="fixed top-0 left-0 w-full bg-gray-900 border-b border-gray-700 text-white flex justify-between items-center px-6 py-3 z-50">
//       {/* Mobile Menu Button */}
//       <button
//         className="md:hidden p-2 rounded hover:bg-gray-800 transition"
//         onClick={toggleSidebar}
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="h-6 w-6 text-cyan-400"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//           strokeWidth={2}
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//         </svg>
//       </button>

//       {/* Right Icons */}
//       <div className="flex items-center space-x-6 ml-auto">
//         {/* GitHub Icon */}
//         <a
//           href="https://github.com/"
//           target="_blank"
//           rel="noreferrer"
//           className="hover:text-cyan-400 transition"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-6 w-6"
//             fill="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 .1 1.6-.7 1.8-1.1.1-.6.4-1 .7-1.2-2.7-.3-5.6-1.4-5.6-6.3 0-1.4.5-2.5 1.2-3.4-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.5 1.3a12 12 0 016.3 0C17 5.3 18 5.6 18 5.6c.6 1.7.2 3 .1 3.3.7.9 1.2 2 1.2 3.4 0 4.9-2.9 6-5.6 6.3.4.4.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0012 .5z" />
//           </svg>
//         </a>

//         {/* Profile Icon */}
//         <img
//           src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//           alt="Profile"
//           className="w-9 h-9 rounded-full border border-cyan-400 cursor-pointer hover:scale-105 transition"
//         />
//       </div>
//     </header>
//   );
// }


import { useState } from "react";
import Topbar from "../components/Topbar";
import Sidebar from "../components/SideBar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-950 min-h-screen flex flex-col text-white">
      {/* Topbar */}
      <Topbar toggleSidebar={() => setIsOpen(!isOpen)} />

      {/* Main Section */}
      <div className="flex flex-1">
        {/* Sidebar (Responsive) */}
        <Sidebar isOpen={isOpen} closeSidebar={() => setIsOpen(false)} />

        {/* Page Content */}
        <main className="flex-1 p-6 mt-14 md:ml-64 transition-all">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}
