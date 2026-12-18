import { useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../lib/api/api";
import NavBar from "../../components/Navbar";

// Reads the response body whether it is JSON or plain text
const readBody = async (res) => {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const getMessage = (body, fallback) => {
  if (typeof body === "string" && body) return body;
  return body?.message || body?.title || fallback;
};

function Register() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!data.userName.trim()) {
      newErrors.userName = "Username is required";
    }

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!data.password) {
      newErrors.password = "Password is required";
    } else if (data.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!data.role) {
      newErrors.role = "Please select a role";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccessMsg("");

    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/Auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const body = await readBody(res);

      if (!res.ok) {
        throw new Error(getMessage(body, "Registration failed."));
      }

      setSuccessMsg("Account created successfully!");
      setData({ userName: "", email: "", password: "", role: "" });
      setErrors({});
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition duration-200 hover:border-red-200 focus:border-red-500 focus:ring-4 focus:ring-red-100";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50 px-4 py-12 mt-10">
      <NavBar />
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-red-100/50 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-red-100 bg-white shadow-2xl shadow-red-100/50">
        <div className="grid md:grid-cols-2">
          {/* Left Side */}
          <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 via-rose-700 to-rose-950 p-12 text-center text-white md:flex">
            {/* Decorative Circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-6xl shadow-xl backdrop-blur-sm">
                🩸
              </div>

              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-200">
                Join Our Community
              </p>

              <h1 className="text-4xl font-extrabold leading-tight">
                Save Lives,
                <br />
                <span className="text-red-200">One Drop at a Time.</span>
              </h1>

              <p className="mt-6 leading-8 text-red-100">
                Become part of a community that connects blood donors with
                people in need. Your kindness can make a life-changing
                difference.
              </p>

              <div className="mt-10 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                <h2 className="text-xl font-bold">Be a Hero Today!</h2>

                <p className="mt-2 text-sm leading-6 text-red-100">
                  Every donor matters. Every contribution brings hope.
                </p>
              </div>

              <p className="mt-10 text-sm font-medium text-red-200">
                Every Drop Counts. ♥
              </p>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="px-6 py-10 sm:px-10 md:px-12">
            {/* Header */}
            <div className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-xs font-bold tracking-widest text-red-600">
                  GET STARTED
                </span>
              </div>

              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Create Account<span className="text-red-600">.</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Join BDMS today and become part of our lifesaving community.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Username <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  name="userName"
                  value={data.userName}
                  onChange={handleChange}
                  className={inputClass}
                />
                {errors.userName && (
                  <p className="mt-1 text-sm text-red-600">{errors.userName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password <span className="text-red-500">*</span>
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  name="password"
                  value={data.password}
                  onChange={handleChange}
                  className={inputClass}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Register As <span className="text-red-500">*</span>
                </label>

                <select
                  value={data.role}
                  name="role"
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="">Select your role</option>
                  <option value="Admin">Organization</option>
                  <option value="User">Patient</option>
                </select>
                {errors.role && (
                  <p className="mt-1 text-sm text-red-600">{errors.role}</p>
                )}
              </div>

              {/* Server messages */}
              {serverError && (
                <p className="text-sm text-red-600">{serverError}</p>
              )}
              {successMsg && (
                <p className="text-sm text-green-600">{successMsg}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-800 py-4 font-bold text-white shadow-lg shadow-red-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? "Creating Account..." : "Create My Account"}

                {!loading && (
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 border-t border-gray-100 pt-6 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-red-600 transition hover:text-red-800"
                >
                  Login here
                </Link>
              </p>
            </div>

            {/* Footer */}
            <p className="mt-8 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} Blood Donor Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;