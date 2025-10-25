import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import Img2 from "../assets/img2.jpg";
import axios from "axios";
import { UserContext } from "../context/UserContext";

const SignupCard = ({ setIsLogin }) => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(""); // Reset error
    setLoading(true); // Start loading

    if (!inputs.username || !inputs.email || !inputs.password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("/api/users/signup", inputs);
      const data = await res.data;

      if (data.error) {
        setError(data.error); // Display error message
        setLoading(false);
        return;
      }

      setUser(data);

      if (data.role === "student") {
        navigate("/student/dashboard");
      } else if (data.role === "teacher") {
        navigate("/teacher/dashboard");
      } else if (data.role === "admin") {
        navigate("/admin/dashboard");
      }

      setLoading(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-richblack-800">
      <div className="bg-white flex shadow-lg rounded-lg overflow-hidden w-[800px]">
        <div className="w-1/2">
          <img src={Img2} alt="Signup" className="object-cover w-full h-full" />
        </div>
        <div className="w-1/2 p-8">
          <h2 className="text-3xl font-bold text-richblack-900 mb-6">
            Sign Up
          </h2>
          <form onSubmit={handleSignup}>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="mb-4">
              <label
                className="block text-richblack-700 mb-2"
                htmlFor="username"
              >
                Username
              </label>
              <input
                className="w-full px-4 py-3 border border-richblack-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100"
                type="text"
                id="username"
                placeholder="Enter your username"
                onChange={(e) =>
                  setInputs({ ...inputs, username: e.target.value })
                }
                value={inputs.username}
              />
            </div>
            <div className="mb-4">
              <label className="block text-richblack-700 mb-2" htmlFor="email">
                Email
              </label>
              <input
                className="w-full px-4 py-3 border border-richblack-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100"
                type="email"
                id="email"
                placeholder="Enter your email"
                onChange={(e) =>
                  setInputs({ ...inputs, email: e.target.value })
                }
                value={inputs.email}
              />
            </div>
            <div className="mb-6">
              <label
                className="block text-richblack-700 mb-2"
                htmlFor="password"
              >
                Password
              </label>
              <input
                className="w-full px-4 py-3 border border-richblack-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100"
                type="password"
                id="password"
                placeholder="Enter your password"
                onChange={(e) =>
                  setInputs({ ...inputs, password: e.target.value })
                }
                value={inputs.password}
              />
            </div>
            <div className="mb-6">
              <label className="block text-richblack-700 mb-2" htmlFor="role">
                Role
              </label>
              <select
                id="role"
                value={inputs.role}
                onChange={(e) => setInputs({ ...inputs, role: e.target.value })}
                className="w-full px-4 py-2 border border-richblack-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button
              className={`w-full py-3 rounded-md transition duration-200 ${
                loading ? "bg-gray-300" : "bg-blue-100 hover:bg-blue-200"
              }`}
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
          <p className="m-3">
            Already a User?{" "}
            <span
              className="cursor-pointer text-blue-950 hover:text-purple-950"
              onClick={() => setIsLogin((prev) => !prev)}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupCard;
