import mongoose from "mongoose"
import validator from "validator"
import argon2 from "argon2";

const{Schema}=mongoose;

const userSchema= new Schema({
  email:{
    type:String,
    unique:true,
    lowercase:true,
    required:true,
    validate:[validator.isEmail,"please enter valid email"]
  },
  username:{
    type:String,
    required:true,
    lowercase:true,
    unique:true
  },
  password:{
    type:String,
    select:false,
    required:true,
    validate:[
      {
        validator:value=>validator.isStrongPassword(value,{
          minLength:8,
          minNumbers:1,
          minLowercase:1,
          minSymbols:1,
          minUppercase:1
        }),
        message:
  "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a symbol.",
      }
    ]
  }
},{
     timestamps: true,
    strict: "throw",
})


userSchema.pre("save",async function(){
  if(!this.isModified("password")){
    return
  }
this.password = await argon2.hash(this.password, {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1
  });  
})

userSchema.methods.comparePasswords= async function (givenPassword) {
  return await argon2.verify(this.password, givenPassword);
};

export const User=mongoose.model("User",userSchema);