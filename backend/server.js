
import express from "express";
import {port} from"./config/config.js"
import dbConnected from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/user",userRoutes);
app.use("/api/todo", todoRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  dbConnected();
});
