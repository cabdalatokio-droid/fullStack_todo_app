import express from "express"
import { authenticate } from "../middlewares/authMiddleWare.js";
import { createTodo } from "../controllers/todoController.js";
const todoRoutes=express.Router();

todoRoutes.post("/create-todo",authenticate,createTodo)



export default todoRoutes