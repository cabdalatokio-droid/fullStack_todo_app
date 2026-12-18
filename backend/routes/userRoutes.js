import express from "express"
import { getCurrentUser, loginUser,logOut, userRegister } from "../controllers/userController.js";
import { authenticate } from "../middlewares/authMiddleWare.js";
import { authLimiter } from "../config/rateLimmiter.js";
const userRoutes=express.Router();
userRoutes.post("/register-user",authLimiter,userRegister)
userRoutes.post("/login-user",authLimiter,loginUser)
userRoutes.post("/logOut-user",logOut)
userRoutes.get("/me", authenticate,getCurrentUser)


export default userRoutes