
import express from "express";
import cors from "cors";
import {port} from"./config/config.js"
import dbConnected from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/user",userRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  dbConnected();
});
