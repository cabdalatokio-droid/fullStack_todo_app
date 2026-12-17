import express from "express";
import sessionMiddleware from "./config/session.js";
import userRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import cors from "cors";

const createdApp=()=>{

  const app=express();
   app.use(helmet());
   app.use(cookieParser());
   app.use(express.json({ limit: "1mb" }));
   app.use(cors({
     origin: process.env.FRONTEND_URL || "http://localhost:5173",
     credentials: true
   }));

  app.use(sessionMiddleware);

  app.use("/api/user",userRoutes);
  app.use("/api/todo", todoRoutes);
  return app
}

export default createdApp