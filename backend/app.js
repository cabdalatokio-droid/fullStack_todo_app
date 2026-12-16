import express from "express";
import sessionMiddleware from "./config/session.js";
import userRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import cookieParser from "cookie-parser";

const createdApp=()=>{

  const app=express();

   app.use(cookieParser());
   app.use(express.json());

  app.use(sessionMiddleware);

  app.use("/api/user",userRoutes);
  app.use("/api/todo", todoRoutes);
  return app
}

export default createdApp