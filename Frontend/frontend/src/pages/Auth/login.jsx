import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

function Login() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!data.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/Auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const body = await readBody(res);

      if (!res.ok) {
        throw new Error(getMessage(body, "Invalid email or password"));
      }

      localStorage.setItem("token", body.token);
      localStorage.setItem("role", body.user.role);
       localStorage.setItem("userName", body.user.userName);
      //  localStorage.setItem("Admin", body.Admin.Admin);
      localStorage.setItem("email", body.user.email);
      console.log("login response:", body);

      console.log("role from server:", JSON.stringify(body.user.role));

      if (body.user.role === "Admin") {
        navigate("/admin");
      } else if (body.user.role === "User") {
        navigate("/patient");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.log(err, "something went wrong");
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <NavBar />
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-center items-center bg-red-700 text-white p-10">
          <div className="text-6xl mb-6">🩸</div>

          <h1 className="text-3xl font-bold mb-4 text-center">Welcome Back!</h1>

          <p className="text-red-100 text-center leading-relaxed">
            Your small contribution can make a big difference. Sign in and
            continue being part of our blood donation community.
          </p>

          <div className="mt-10 border border-red-400 rounded-xl p-5 text-center">
            <h2 className="text-xl font-semibold mb-2">
              Donate Blood, Save Lives
            </h2>

            <p className="text-sm text-red-100">
              Together, we can make our community healthier and stronger.
            </p>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Login</h2>

            <p className="text-gray-500 mt-2">
              Welcome back! Please enter your credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="xyz@gmail.com"
                value={data.email}
                name="email"
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={data.password}
                name="password"
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Server error */}
            {serverError && (
              <p className="text-sm text-red-600">{serverError}</p>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
          </form>

          {/* Register Link */}
          <div className="mt-7 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-red-600 font-semibold hover:text-red-800 transition"
            >
              Register here
            </Link>
          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            © 2026 Blood Donor Management System
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;