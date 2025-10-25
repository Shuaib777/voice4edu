import Ticket from "../models/ticketModel.js";

export const createTicket = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log(userId);

    const newTicket = new Ticket({
      title: req.body.title,
      description: req.body.description,
      city: req.body.city,
      school: req.body.school,
      issueType: req.body.issueType,
      user: userId,
    });

    const savedTicket = await newTicket.save();

    res.status(201).json(savedTicket);
  } catch (error) {
    console.log("error in create ticket");
    res.status(500).json({ message: error.message });
  }
};

export const getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find().populate("user", "username email");
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate(
      "user",
      "username email"
    );
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTicket = async (req, res) => {
  try {
    const userId = req.user._id;
    const ticketId = req.params.id;

    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.user.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "Forbidden: You can only delete your own tickets" });
    }

    await Ticket.findByIdAndDelete(ticketId);

    res.status(200).json({ message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getTicketsByUser = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id }).populate(
      "user",
      "username email"
    );
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
