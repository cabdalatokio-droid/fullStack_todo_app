
import { secret_key } from "../config/config.js";
import { User } from "../models/User.js"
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



const regenerateSession = (req) => {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) {
        return reject(error);
      }

      resolve();
    });
  });
};

const saveSession = (req) => {
  return new Promise((resolve, reject) => {
    req.session.save((error) => {
      if (error) {
        return reject(error);
      }

      resolve();
    });
  });
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user
    const isUserExist = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!isUserExist) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Verify password
    const isPasswordCorrect =
      await isUserExist.comparePasswords(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Create a new session
    await regenerateSession(req);

    // Store authenticated user's ID
    req.session.userId = isUserExist._id.toString();

    // Persist session in MongoDB
    await saveSession(req);

          // Return response
      const userResponse = isUserExist.toObject();

      delete userResponse.password;

      return res.status(200).json({
        ...userResponse,
        success: true,
        message: "Login successful",
      });

  } catch (error) {
    console.error("Error at loginUser:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};



export const logOut = (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Unable to log out",
      });
    }

    res.clearCookie("todo.sid", {
      httpOnly: true,
      secure: false, // use true in HTTPS production
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  });
};


export const getCurrentUser=async(req,res)=>{
 try {
  const user= await User.findById(req.user._id).select("username,email")
  if(!user){
    return res.status(404).json({
      success:false,
      message:"User not Found"
    })
  }

    return res.status(200).json({
      success:true,
      user
    })
  

 } catch (error) {
   console.error("Failed to get current user:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load user",
    });
  
 }
}
