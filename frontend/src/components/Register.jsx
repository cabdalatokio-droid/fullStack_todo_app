import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

import { Link, useNavigate } from "react-router"
import {  useState } from "react"
import toast from 'react-hot-toast';
import { registerUser } from "../Services/apiRequests"
const  initialFormData={
  username:"",
  email:"",
  password:""
}
export default function Register() {
  const navigate=useNavigate();
  const [formData, setFormData] = useState( initialFormData);
const [loading, setLoading] = useState(false);

 const handleInputChange=(e)=>{
  const{name,value}=e.target;
 setFormData((prev)=>({
  ...prev,
  [name]:value
 }))
  
 }
 const handleSubmit=async(e)=>{
  e.preventDefault();
try {
  setLoading(true)
   const {data}= await registerUser(formData);
   console.log(data);
     toast.success("seccessfully Registered");
        setFormData( initialFormData);
        navigate('/login')

}catch (error) {
  const message =
    error.response?.data?.message ||
    "Registration failed. Please try again.";

  toast.error(message);
} finally {
  setLoading(false);
}

 }
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Create Your Account</CardTitle>
          <CardDescription>
            Sign up to organize your workspace and tasks.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
         <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  onChange={handleInputChange}
                  id="username"
                  name="username"
                  type="text" 
                  placeholder="Enter your Username"
                  value={formData.username}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  onChange={handleInputChange}
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your Email"
                  value={formData.email}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  onChange={handleInputChange}
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  required
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-[#0F766E] text-white">
                {loading ? "Registering..." : "Register"}
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="pt-2">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <span>Already have an account?</span>{" "}
            <Link className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80" to="/login">Sign In</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
