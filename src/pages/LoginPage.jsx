import React, { useState } from "react";
import Logo from "../components/Logo";
import Card from "../components/Card";
import landingBg from "../assets/lxnMain.png";
import { XMarkIcon } from "@heroicons/react/24/outline";

const roles = [
  "Campaign Manager",
  "Candidate",
  "Data Analyst",
  "Field Organizer",
  "Communications Director",
];

const LoginPage = ({ setPage, setUserRole }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      if (data.role !== selectedRole) {
        setError(`Role mismatch. Your registered role is "${data.role}".`);
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      setUserRole(data.role);
      setPage("dashboard");
    } catch (err) {
      setError("Server error. Please try again later.");
      setLoading(false);
    }
  };

  return (
    <div
      className="relative h-screen w-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${landingBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

      {/* Close button */}
      <button
        onClick={() => setPage("landing")}
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/70 hover:bg-white/90 transition-all shadow-lg backdrop-blur-md"
        aria-label="Close"
      >
        <XMarkIcon className="h-6 w-6 text-gray-800" />
      </button>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md px-4 sm:px-6 md:px-8">
        <Card className="p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl border border-white/30 bg-white/30 dark:bg-gray-900/30 backdrop-blur-2xl transition-all transform hover:scale-[1.02]">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Logo className="w-28 sm:w-36 h-auto" />
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 animate-fadeIn"
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                required
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-4 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-4 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="role"
                className="block mb-2 text-sm font-semibold text-gray-800 dark:text-gray-200"
              >
                Select Your Role
              </label>
              <select
                id="role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-4 py-3 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold shadow-lg transition-transform focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Extra Links */}
          <div className="mt-6 text-center text-sm text-gray-200">
            Forgot password?{" "}
            <a
              href="#"
              className="text-indigo-300 hover:underline"
              onClick={(e) => e.preventDefault()}
            >
              Reset it here
            </a>
          </div>

          <div className="mt-8 text-center text-sm text-gray-200">
            Don&apos;t have an account?{" "}
            <a
              href="#"
              onClick={() => setPage("landing")}
              className="text-indigo-300 hover:underline font-medium"
            >
              Contact Sales
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
