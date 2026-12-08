import express from "express"
import { loginUser, userRegister } from "../controllers/userController.js";
const userRoutes=express.Router();
userRoutes.post("/register-user",userRegister)
userRoutes.post("/login-user",loginUser)


export default userRoutes