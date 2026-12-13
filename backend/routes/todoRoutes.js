import express from "express"
import { authenticate } from "../middlewares/authMiddleWare.js";
import { createTodo, deleteTodo, getTodos, updateTodo, updateTodoStatus, } from "../controllers/todoController.js";
const todoRoutes = express.Router();

todoRoutes.post("/create-todo", authenticate, createTodo)
todoRoutes.get("/get-todos", authenticate, getTodos)
todoRoutes.post("/updateTodo-status/:id",authenticate,updateTodoStatus)
todoRoutes.patch("/update-todo/:id",authenticate,updateTodo);
todoRoutes.delete("/delete-todo/:id",authenticate,deleteTodo)

export default todoRoutes
