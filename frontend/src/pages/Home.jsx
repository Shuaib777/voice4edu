import React, { useContext } from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/education-bg.jpg";
import studentsImage from "../assets/students.jpg";
import resourcesImage from "../assets/resources.jpg";
import ticketsImage from "../assets/tickets.jpg";
import { UserContext } from "../context/UserContext";

const Home = () => {
  const { user } = useContext(UserContext);

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <main className="flex-1 flex flex-col items-center justify-center p-6 bg-black bg-opacity-60">
        <h1 className="text-5xl font-bold mb-8 text-center">
          Empowering Education in Rural Areas
        </h1>
        <p className="text-xl mb-12 text-center max-w-3xl">
          Voice4Edu is dedicated to bridging the educational gap in rural areas
          by providing tools for effective infrastructure planning, resource
          management, and a robust ticketing system for raising concerns and
          requests.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
          <Link
            to="/student/dashboard"
            className="bg-blue-500 hover:bg-blue-600 p-6 rounded-lg text-center transition duration-300"
          >
            <img
              src={studentsImage}
              alt="Students"
              className="h-32 w-full object-cover rounded-md mb-4"
            />
            <h2 className="text-2xl font-semibold">School Dashboard</h2>
            <p className="mt-2">
              Access resources and raise tickets for better facilities.
            </p>
          </Link>
          <Link
            to="/admin/dashboard"
            className="bg-green-500 hover:bg-green-600 p-6 rounded-lg text-center transition duration-300"
          >
            <img
              src={resourcesImage}
              alt="Resources"
              className="h-32 w-full object-cover rounded-md mb-4"
            />
            <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
            <p className="mt-2">
              Manage educational resources and view all raised tickets.
            </p>
          </Link>
          <Link
            to={user?.role === "student" ? "student/ticket" : "admin/ticket"}
            className="bg-red-500 hover:bg-red-600 p-6 rounded-lg text-center transition duration-300"
          >
            <img
              src={ticketsImage}
              alt="Tickets"
              className="h-32 w-full object-cover rounded-md mb-4"
            />
            <h2 className="text-2xl font-semibold">Ticketing System</h2>
            <p className="mt-2">
              Raise concerns or request improvements to your school facilities.
            </p>
          </Link>
        </div>
      </main>

      <footer className="bg-black bg-opacity-70 p-6">
        <div className="container mx-auto text-center">
          <p className="text-sm">&copy; 2024 Voice4Edu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
