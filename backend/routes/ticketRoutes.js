import express from "express";
import {
  createTicket,
  getTickets,
  getTicketById,
  deleteTicket,
  getTicketsByUser,
} from "../controller/ticketController.js";
import protectRoute from "../middlewares/protectRoute.js";

const ticketsRouter = express.Router();

ticketsRouter
  .get("/user/", protectRoute, getTicketsByUser)
  .post("/", protectRoute, createTicket)
  .get("/", getTickets)
  .get("/:id", getTicketById)
  .delete("/:id", protectRoute, deleteTicket);

export default ticketsRouter;
