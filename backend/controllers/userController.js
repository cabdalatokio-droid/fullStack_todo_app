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

  
  res.status(500).json({
    success: false,
    message: "An error occurred during registration",
  });
}




}

// const loginUser=async(req,res)=>{
//   try {
//     const{email,password}=req.body;

//     const isUserExist= await User.findOne({
//       email:email.toLowerCase()
//     }).select("+password");
    
//     if(!isUserExist){
//     return res.status(400).send({
//       message:"invalid email or password"
//     })
//     const isPasswordCorrect= await isUserExist.comparePasswords(password);
//     if(!isPasswordCorrect){
//       return res.status(400).send({
//         message:"password is incorrect"
//       })
//     }
//     }

//     res.status(200).json({
//       message:'login Seccessfull',

//     })
    
//   } catch (error) {
    
//   }
// }