import { useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../lib/api/axiosInstance";

function Register() {
    const [loading, setLoading] = useState(false)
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

  const handleClick = async(e) => {
    e.preventDefault();

    if (!data.userName || !data.email || !data.password || !data.role) {
  alert("All the fields are required")
    } 

    try{
        setLoading(true);
        const response = await axiosInstance.post(
            "/Auth/register",
            data
        );
        alert(response.data.mesage || "Registration successful!")

        setData({
            userName:"",
            email:"",
            password:"",
            role:"",
        })

    }
    catch(err){
        console.log("Somethig went wrong", err)
        const message =
        err.response?.data?.message ||
        err.response?.data?.title ||
        "Registration failed. Please try again.";

      alert(message);

    }
    finally{
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center items-center bg-red-700 text-white p-10">

          <div className="text-6xl mb-6">🩸</div>

          <h1 className="text-3xl font-bold mb-4 text-center">
            Save Lives, Donate Blood
          </h1>

          <p className="text-red-100 text-center leading-relaxed">
            Every drop counts. Join our blood donation community
            and become someone's reason to smile.
          </p>

          <div className="mt-10 border border-red-400 rounded-xl p-5 text-center">
            <h2 className="text-xl font-semibold mb-2">
              Be a Hero Today!
            </h2>
            <p className="text-sm text-red-100">
              Your contribution can make a life-changing difference.
            </p>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="p-6 sm:p-10">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Let's be a member and help the community.
            </p>
          </div>

          <form onSubmit={handleClick} className="space-y-5">

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                name="userName"
                value={data.userName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="xyz@gmail.com"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                name="password"
                value={data.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Register As
              </label>

              <select
                value={data.role}
                name="role"
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100 text-gray-600"
              >
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
            >
              Register Now
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-7 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-red-600 font-semibold hover:text-red-800 transition"
            >
              Login here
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

export default Register;