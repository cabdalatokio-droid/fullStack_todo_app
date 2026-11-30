import express from "express"
import { userRegister } from "../../controllers/userController.js";
const userRoutes=express.Router();
userRoutes.post("/register-user",userRegister)


export default userRoutes