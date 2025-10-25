import React from "react";

const TicketDetails = ({ ticket, onClose }) => {
  if (!ticket) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-richblack-700 p-6 rounded-lg w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-6">Ticket Details</h2>
        <div>
          <h3 className="text-xl font-bold mb-4">{ticket.title}</h3>
          <p className="mb-2">
            <strong>City:</strong> {ticket.city}
          </p>
          <p className="mb-2">
            <strong>School:</strong> {ticket.school}
          </p>
          <p className="mb-4">
            <strong>Description:</strong> {ticket.description}
          </p>
          <p>
            <strong>Status:</strong> {ticket.status}
          </p>
          <p>
            <strong>Created At:</strong> {ticket.createdAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
