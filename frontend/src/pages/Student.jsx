import React from "react";
import { Link } from "react-router-dom";

const Student = () => {
  return (
    <div className="min-h-screen bg-richblack-800 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Student Dashboard</h1>
      <div className="grid grid-cols-1 gap-8">
        <Link
          to="/student/ticket"
          className="bg-blue-100 text-white py-4 px-8 rounded-md text-center hover:bg-blue-200 transition duration-200"
        >
          Go to Ticketing System
        </Link>
        <Link
          to="/student/erms"
          className="bg-blue-100 text-white py-4 px-8 rounded-md text-center hover:bg-blue-200 transition duration-200"
        >
          Go to Educational Resource Management System (ERMS)
        </Link>
      </div>
    </div>
  );
};

export default Student;
