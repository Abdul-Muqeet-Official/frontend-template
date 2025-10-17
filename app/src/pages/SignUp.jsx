import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { createUser } from "../api/auth/auth.api";

export function SignupPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            const response = await createUser({ firstName, lastName, email, password });
            console.log("User created:", response);
            if (response.status) {
                navigate("/signin");
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: response.message,
                });
            }

        } catch (error) {
            console.error("Error during sign up:", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">
            <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

                <div className="space-y-5">
                    <div>
                        <label className="block text-sm mb-1">Full Name</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Full Name</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg font-semibold bg-purple-600 hover:bg-purple-700 transition-colors"
                        onClick={handleSubmit}
                    >
                        Sign Up
                    </button>
                </div>

                <div className="mt-6 text-center text-sm text-gray-400">
                    <p>
                        Already have an account? {" "}
                        <Link to="/signin" className="text-purple-400 hover:text-purple-300 font-medium">
                            Sign in
                        </Link>
                    </p>
                </div>

                <div className="mt-8 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gray-700"></div>
                    <span className="text-xs text-gray-500">OR</span>
                    <div className="h-px flex-1 bg-gray-700"></div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                    <button className="py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition">Google</button>
                    <button className="py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition">GitHub</button>
                    <button className="py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition">Apple</button>
                </div>
            </div>
        </div>
    );
}
