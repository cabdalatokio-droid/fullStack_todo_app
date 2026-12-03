import { User } from "../backend/models/User.js"
export const userRegister=async(req,res)=>{
  try {
    const{email,username,password}=req.body;

    const userExist= await  User.findOne({
      $or:[
        {email:email.toLowerCase()},
        {username:username.toLowerCase()}
      ]
    });
    if (userExist){
      return res.status(400).send("please email or username already exist")
    };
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
  } catch (error) {
      console.log("error at registeruser",error.message)
     return res.status(500).send({
      success: false,
     message: "An error occurred during registration"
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