import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import Img1 from "../assets/img1.jpg";
import axios from "axios";
import { UserContext } from "../context/UserContext";

const LoginCard = ({ setIsLogin }) => {
  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState(null); // State to store the error message

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate(); // Initialize useNavigate

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/api/users/login", inputs);
      const data = await res.data;

      if (data.error) {
        setError(data.error);
        return;
      }

      localStorage.setItem("user-details", JSON.stringify(data));
      setUser(data);

      if (data.role === "student") {
        navigate("/student/dashboard");
      } else if (data.role === "teacher") {
        navigate("/teacher/dashboard");
      } else if (data.role === "admin") {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again."); // Set generic error message
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-richblack-800">
      <div className="bg-white flex shadow-lg rounded-lg overflow-hidden w-[700px]">
        <div className="w-1/2">
          <img src={Img1} alt="Login" className="object-cover w-full h-full" />
        </div>
        <div className="w-1/2 p-8">
          <h2 className="text-3xl font-bold text-richblack-900 mb-6">Login</h2>
          {error && <div className="text-red-500 mb-4">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-6">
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
                placeholder="Enter username"
                onChange={(e) =>
                  setInputs({ ...inputs, username: e.target.value })
                }
                value={inputs.username}
              />
            </div>
            <div className="mb-8">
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
            <button
              type="submit"
              className="w-full bg-blue-100 text-white py-3 rounded-md hover:bg-blue-200 transition duration-200"
            >
              Login
            </button>
          </form>

          <p className="m-3">
            Already a User?{" "}
            <span
              className="cursor-pointer text-blue-950 hover:text-purple-950"
              onClick={() => setIsLogin((prev) => !prev)}
            >
              Signup
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;
