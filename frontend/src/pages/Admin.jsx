import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-richblack-800 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 gap-8">
        <Link
          to="/admin/ticket"
          className="bg-blue-100 text-white py-4 px-8 rounded-md text-center hover:bg-blue-200 transition duration-200"
        >
          View All Tickets
        </Link>
        <Link
          to="/admin/chart"
          className="bg-blue-100 text-white py-4 px-8 rounded-md text-center hover:bg-blue-200 transition duration-200"
        >
          View Rural Area Educational Chart
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
