import { Link } from "react-router-dom";

export default function Topbar({ toggleSidebar }) {
    return (
        <header className="fixed top-0 left-0 w-full bg-gray-900 border-b border-gray-700 text-white flex justify-between items-center px-6 py-3 z-50">
            {/* Mobile Menu Button */}
            <button
                className="md:hidden p-2 rounded hover:bg-gray-800 transition"
                onClick={toggleSidebar}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            {/* Right Icons */}
            <div className="flex items-center space-x-6 ml-auto">
                {/* GitHub Icon */}
                <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cyan-400 transition"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 .1 1.6-.7 1.8-1.1.1-.6.4-1 .7-1.2-2.7-.3-5.6-1.4-5.6-6.3 0-1.4.5-2.5 1.2-3.4-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.5 1.3a12 12 0 016.3 0C17 5.3 18 5.6 18 5.6c.6 1.7.2 3 .1 3.3.7.9 1.2 2 1.2 3.4 0 4.9-2.9 6-5.6 6.3.4.4.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0012 .5z" />
                    </svg>
                </a>

                {/* Profile Icon */}
                <Link
                    to="/profile"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="Profile"
                        className="w-9 h-9 rounded-full border border-cyan-400 cursor-pointer hover:scale-105 transition"
                    />
                </Link>
            </div>
        </header>
    );
}
