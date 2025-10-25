// App.jsx
import React, { useState } from "react";
import AdminTicketList from "../components/AdminTicketList";
import TicketDetails from "../components/TicketDetails";

const App = () => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  return (
    <div className="w-full">
      <div className="w-full">
        <TicketDetails ticket={selectedTicket} />
        <AdminTicketList ticket={selectedTicket} />
      </div>
    </div>
  );
};

export default App;
