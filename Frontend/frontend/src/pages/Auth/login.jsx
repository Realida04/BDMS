import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../lib/api/api";
import NavBar from "../../components/Navbar";
function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    email: "",
    password: "",
    error: ""
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newError = {};
    if (!data.email.trim()) {
      newError.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      newError.email = "Enter a valid email address";
    }
    if (!data.password) {
      newError.password = "Password is required";
    } else if (data.password < 8) {
      newError.password = "Password must be at least 8 character";
    }

     if (!data.email.trim() || !data.password) {
    newError.error = "All the fields are required";
  } 
 
    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

if (!validate()) return;

  setLoading(true);
    
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/Auth/login`,{
        method:  "POST",
        headers:{"Content-Type" : "application/json"},
        credentials: "include",
        body:JSON.stringify(data)
        
      });
      const result = await res.json();

      if (!res.ok) {
  throw new Error(result.message || "Invalid email or password");
}
      localStorage.setItem("token", result.token);
console.log("role from server:", JSON.stringify(result.user.role));
     if (result.user.role === "Admin") {
      navigate("/admin");
    } else if (result.user.role === "User") {
      navigate("/patient");
    } else {
      navigate("/");
    }
    } catch (err) {
      console.log(err, "something went wrong");
      setError(err.message)
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <NavBar/>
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
              {error.email && <p style={{ color: "red" }}>{error.email}</p>}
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
              {error.email && <p style={{ color: "red" }}>{error.password}</p>}
            </div>
<div> 
  
  <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg"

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
