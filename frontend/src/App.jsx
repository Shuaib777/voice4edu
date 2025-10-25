import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import Register from "./pages/Register";
import Student from "./pages/Student";
import Ticket from "./pages/Ticket";
import ERMS from "./pages/ERMS";
import Admin from "./pages/Admin";
import Teacher from "./pages/Teacher";
import Home from "./pages/Home";
import Chart from "./pages/Chart";
import Header from "./components/Header";
import AdminTicket from "./pages/AdminTicket";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student/dashboard" element={<Student />} />
        <Route path="/student/erms" element={<ERMS />} />
        <Route path="/student/ticket" element={<Ticket />} />
        <Route path="/admin/ticket" element={<AdminTicket />} />
        <Route path="/admin/chart" element={<Chart />} />
        <Route path="/teacher/dashboard" element={<Teacher />} />
        <Route path="/admin/dashboard" element={<Admin />} />
      </Routes>
    </>
  );
};

export default App;
