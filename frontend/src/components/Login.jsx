import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock } from "lucide-react"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import axios from 'axios'
import toast from 'react-hot-toast'
import {useUser} from "../hooks/useUser"

const initialData={
     email:"",
    password:""
}
export default function Login() {
  const{login}=useUser();
  const [formData,setFormData]=useState(initialData);
  const navigate=useNavigate();

  const handleChange=(e)=>{
    const{name,value}=e.target
    setFormData((prev)=>({
      ...prev,
      [name]:value
     }))
  }

  const handleSubmit=async(e)=>{
      e.preventDefault();
    try {
          const {data}=await axios.post("/api/user/login-user",formData);
    console.log(data);
    toast.success(data.message);
    login(data,data.SESSION_DURATION)
    navigate("/home")
    setFormData(initialData)

      
    } catch (error) {
      console.log(error.message)
      const errorMessage = error.response?.data?.message || "Login failed";
      toast.error(errorMessage);
    }

  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to access your workspace and tasks.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
        <CardContent className="space-y-5">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                Email Address
              </Label>
              <Input type="email" name="email" value={formData.email} placeholder="eleanor.vance@studio.com" onChange={handleChange}/>
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                Password
              </Label>
              <Input type="password" placeholder="••••••••" name="password" value={formData.password} onChange={handleChange}/>
            </div>
          </div>
        </CardContent>
        <CardFooter className="mt-6">
          <Button    type="submit" className="w-full bg-[#0F766E] text-white">Sign In →</Button>
        </CardFooter>
        </form>
        <CardFooter className="pt-2">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <span>Don't have an account?</span>{" "}
            <Link to="/register" className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80">
              Sign Up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
