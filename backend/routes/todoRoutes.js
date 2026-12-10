import express from "express"
import { authenticate } from "../middlewares/authMiddleWare.js";
import { createTodo, getTodos, } from "../controllers/todoController.js";
const todoRoutes = express.Router();

todoRoutes.post("/create-todo", authenticate, createTodo)
todoRoutes.get("/get-todos", authenticate, getTodos)

export default todoRoutes
