import jwt from "jsonwebtoken";
import { User } from "../models/User.js"
import{secret_key} from "../config/config.js"
export const userRegister=async(req,res)=>{
  try {
    const{email,username,password}=req.body;

    const userExist= await  User.findOne({
      $or:[
        {email:email.toLowerCase()},
        {username:username.toLowerCase()}
      ]
    });
    if (userExist) {
    return res.status(400).json({
     success: false,
    message: "Email or username already exists.",
   });
}
    const userInfo= new User(
      {
      email:email,
      username:username,
      password:password
    }
    );
    await userInfo.save();
    userInfo.password=undefined;

      res.status(201).send({
      success:true,
      message:"registered successfully"
    });
  }  catch (error) {
  console.error("Error at registerUser:", error);

  // Handle Mongoose validation errors to show the specific validation message
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(err => err.message);
    return res.status(400).json({
      success: false,
      message: messages.join(", "),
    });
  }

  res.status(500).json({
    success: false,
    message: "An error occurred during registration",
  });
}




}

export const loginUser=async(req,res)=>{
  try {
    const{email,password}=req.body;

    const isUserExist= await User.findOne({
      email:email.toLowerCase()
    }).select("+password");
    
    if(!isUserExist){
    return res.status(400).send({
      message:"invalid credentials "
    })
  }
    const isPasswordCorrect= await isUserExist.comparePasswords(password);
    if(!isPasswordCorrect){
      return res.status(400).send({
        message:"password is  credentials"
      })
    }
  

    const SESSION_DURATION=7*24*60*60;
    const token =jwt.sign(
      {_id:isUserExist._id},
      secret_key,
      {
       expiresIn:SESSION_DURATION
      }
    
    )

    res.cookie("token",token,{
     httpOnly:true,
     maxAge:SESSION_DURATION*1000,
     secure:false
    })

   isUserExist.password=undefined;
    res.status(200).json({
      ...isUserExist.toJSON(),
      message:'login Successful',
      SESSION_DURATION
      

    })
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message:"internal server error"
    })
    
  }
}