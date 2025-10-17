import { useEffect } from "react";
import { useState } from "react";
import { getUserDetail } from "../api/user/user.api";

export default function Profile() {
  const [showPasswordUI, setShowPasswordUI] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [userDetail , setUserDetail] = useState(null);

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    // Cleanup the object URL when component unmounts or image changes
    async function fetchUserDetail() {
      const uuid = localStorage.getItem("uuid");
      const data = await getUserDetail(uuid);
      console.log("User Detail:", data.user);
      setUserDetail(data.user);
    }

    fetchUserDetail();
  },[]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center py-10 px-6">
      {/* Profile Image Section */}
      <div className="relative mb-8">
        <img
          src={
            profileImage ||
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          }
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-cyan-400 object-cover shadow-lg"
        />

        {/* Hidden file input */}
        <input
          type="file"
          id="profileImage"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />

        {/* Camera Icon */}
        <label
          htmlFor="profileImage"
          className="absolute bottom-1 right-2 bg-cyan-500 p-2 rounded-full cursor-pointer hover:bg-cyan-400 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-900"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 7h4l2-3h6l2 3h4a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2V9a2 2 0 012-2z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11a3 3 0 100 6 3 3 0 000-6z"
            />
          </svg>
        </label>
      </div>

      {/* Profile Info Fields */}
      <div className="w-full max-w-md bg-gray-800/70 border border-gray-700 rounded-2xl shadow-xl p-8 space-y-5">
        <div>
          <label className="block text-sm text-gray-400 mb-1">First Name</label>
          <input
            type="text"
            placeholder={`${userDetail ? userDetail.firstName : "Enter First Name"}`}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Last Name</label>
          <input
            type="text"
            placeholder={`${userDetail ? userDetail.lastName : "Enter Last Name"}`}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Email</label>
          <input
            type="email"
            placeholder={`${userDetail ? userDetail.email : "Enter Email"}`}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Edit Password Button */}
        {!showPasswordUI && (
          <button
            onClick={() => setShowPasswordUI(true)}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-2 rounded-lg mt-3 transition-all"
          >
            Edit Password
          </button>
        )}

        {/* Password Change UI */}
        {showPasswordUI && (
          <div className="mt-5 p-5 border border-gray-700 rounded-xl bg-gray-900/60 transition-all duration-300">
            <h3 className="text-cyan-400 text-lg font-semibold mb-4">
              Change Password
            </h3>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter New Password"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setShowPasswordUI(false)}
                className="px-5 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-all"
              >
                Cancel
              </button>

              <button className="px-5 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition-all">
                Save Password
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
