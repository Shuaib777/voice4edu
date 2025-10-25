// App.jsx
import React, { useContext, useState } from "react";
import TicketForm from "../components/TicketForm";
import TicketList from "../components/TicketList";
import TicketDetails from "../components/TicketDetails";

const App = () => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  return (
    <div className="w-full">
      <TicketForm />
      <div className="w-full">
        <TicketDetails ticket={selectedTicket} />
        <TicketList onSelectTicket={setSelectedTicket} />
      </div>
    </div>
  );
};

export default App;
