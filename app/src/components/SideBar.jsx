import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { getUserDetail } from "../api/user/user.api";

export default function Sidebar({ isOpen, closeSidebar }) {

    const [userDetail, setUserDetail] = useState(null);

    const navigate = useNavigate();
    const handleLogout = () => {
      // Clear user data from localStorage
      localStorage.removeItem("uuid");

        // Redirect to signin page

        navigate("/signin");
    }

    useEffect(() => {
      // Cleanup the object URL when component unmounts or image changes
      async function fetchUserDetail() {
        const uuid = localStorage.getItem("uuid");
        const data = await getUserDetail(uuid);
        setUserDetail(data.user);
      }
      fetchUserDetail();
    }, []);
  const navItems = [
    "Categories",
    "Product",
    "Sales",
    "Users",
    "Messages",
    "Settings",
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bg-gray-900 h-full w-64 text-white border-r border-gray-700 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Profile Section */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-gray-700">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            className="w-10 h-10 rounded-full border border-cyan-400"
          />
          <div>
            <h3 className="font-semibold text-cyan-400">{userDetail ? userDetail.firstName : ""} {userDetail ? userDetail.lastName : ""}</h3>
            <p className="text-xs text-gray-400">{userDetail ? userDetail.email : ""}</p>
          </div>
        </div>

        {/* Navigation */}
        <ul className="mt-6 space-y-2 px-4">
          {navItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-800 hover:text-cyan-400 transition"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 w-full border-t border-gray-700 p-4 flex justify-between items-center">
          <button className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg transition-all text-sm font-medium"
            onClick={handleLogout}
          >
            Logout
          </button>
          <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-cyan-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4l3 3m6 1a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}
