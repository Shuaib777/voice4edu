// components/AdminTicketList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import TicketDetails from "./TicketDetails";

const AdminTicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axios.get("/api/tickets", {
          withCredentials: true,
        });
        const sortedTickets = response.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setTickets(sortedTickets);
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load tickets");
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleCloseDetails = () => {
    setSelectedTicket(null);
  };

  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <div className="min-h-screen bg-richblack-800 text-white flex flex-col items-center">
      <div className="w-full max-w-4xl bg-richblack-700 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">All Tickets</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <ul className="space-y-4">
          {tickets.length > 0 ? (
            tickets.map((ticket) => (
              <li
                key={ticket._id}
                className="border border-gray-600 p-4 rounded-md bg-richblack-600 cursor-pointer"
                onClick={() => handleTicketClick(ticket)}
              >
                <h3 className="text-xl font-semibold">{ticket.title}</h3>
                <p className="mt-2 text-gray-400">City: {ticket.city}</p>
                <p className="mt-2 text-gray-400">School: {ticket.school}</p>
                <p className="mt-2 text-gray-300">Status: {ticket.status}</p>
              </li>
            ))
          ) : (
            <p className="text-gray-400">No tickets found.</p>
          )}
        </ul>
        {selectedTicket && (
          <TicketDetails ticket={selectedTicket} onClose={handleCloseDetails} />
        )}
      </div>
    </div>
  );
};

export default AdminTicketList;
