import express from "express"
import { getCurrentUser, loginUser,logOut, userRegister } from "../controllers/userController.js";
import { authenticate } from "../middlewares/authMiddleWare.js";
const userRoutes=express.Router();
userRoutes.post("/register-user",userRegister)
userRoutes.post("/login-user",loginUser)
userRoutes.post("/logOut-user",logOut)
userRoutes.get("/me", authenticate,getCurrentUser)


export default userRoutes