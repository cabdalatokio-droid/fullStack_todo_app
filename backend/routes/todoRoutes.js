import express from "express"
import { authenticate } from "../middlewares/authMiddleWare.js";
import { createTodo, getTodos, toggleTodo, deleteTodo } from "../controllers/todoController.js";
const todoRoutes = express.Router();

todoRoutes.post("/create-todo", authenticate, createTodo)
todoRoutes.get("/get-todos", authenticate, getTodos)
todoRoutes.patch("/:id/toggle", authenticate, toggleTodo)
todoRoutes.delete("/:id", authenticate, deleteTodo)

export default todoRoutes
