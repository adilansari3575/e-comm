import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRemember(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("⚠️ All fields are required");
      return;
    }

    try {
      setLoading(true);
      // ✅ Call your backend API instead of reqres
      const res = await axios.post("http://localhost:8000/userLogin", {
        email,
        password,
      });

      if (res.status === 200) {
        if (remember) {
          localStorage.setItem("rememberEmail", email);
        } else {
          localStorage.removeItem("rememberEmail");
        }

        localStorage.setItem("token", res.data.token || "dummyToken"); // optional
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.msg || "❌ Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side with Background Image */}
      <div className="hidden lg:flex lg:w-1/2 relative mt-10">
        <img
          src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=80"
          alt="Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/50 to-pink-700/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-10">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">
            <span className="text-yellow-300">Little</span> Wonder Store
          </h1>
          <p className="mt-4 text-lg max-w-md text-center">
            Discover your style with exclusive collections & premium fashion.
          </p>
        </div>
      </div>

      {/* Right Side with Login Form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-gradient-to-r from-pink-100 to-pink-200">
        <div className="backdrop-blur-xl bg-white/70 shadow-2xl rounded-2xl p-10 w-full max-w-md animate-fadeIn">
          <h2 className="text-3xl font-extrabold text-center text-pink-600 mb-6">
            Welcome Back 👋
          </h2>

          {error && (
            <p className="bg-red-100 text-red-600 p-2 rounded-md text-center mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none shadow-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none shadow-sm"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-600 hover:text-pink-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                  className="accent-pink-500"
                />
                Remember Me
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-pink-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 transition transform hover:scale-105 shadow-lg"
            >
              {loading ? "Logging in..." : (<><LogIn size={18} /> Login</>)}
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-pink-600 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
