import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/connectDB.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRoutes.js";
import ticketsRouter from "./routes/ticketRoutes.js";

dotenv.config();

connectDB();
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/users/", userRouter);
app.use("/api/tickets/", ticketsRouter);

app.listen(PORT, () => {
  console.log(`server running at localhost ${PORT}`);
});
