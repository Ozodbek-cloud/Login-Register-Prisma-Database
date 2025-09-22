import React from "react";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";

function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
            <div className="absolute inset-0">
                <div className="w-72 h-72 bg-white/10 rounded-full absolute -top-10 -left-10 blur-3xl animate-pulse"></div>
                <div className="w-72 h-72 bg-white/10 rounded-full absolute bottom-0 right-0 blur-3xl animate-pulse"></div>
            </div>

            <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 relative z-10">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
                    <p className="text-gray-500">Sign in to continue</p>
                </div>

                <form className="space-y-4">
                    <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
                        <Mail className="text-gray-400 w-5 h-5 mr-2" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full bg-transparent outline-none text-gray-700"
                        />
                    </div>

                    <div className="flex items-center border rounded-xl px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-400">
                        <Lock className="text-gray-400 w-5 h-5 mr-2" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full bg-transparent outline-none text-gray-700"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="accent-indigo-600" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="text-indigo-600 font-semibold hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-4">
                    <Link href={'/register'}>
                        Don’t have an account?
                    </Link>
                    <a href="#" className="text-indigo-600 font-semibold hover:underline">
                        Sign Up
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Login;
