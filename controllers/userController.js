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