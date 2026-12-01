import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Mail, Lock, User } from "lucide-react"

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Create Your Workspace</CardTitle>
          <CardDescription>
            Find calm in your daily rhythm and master your tasks.
          </CardDescription>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Step 1 of 1</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="w-full justify-start items-center gap-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center">
                <span className="relative flex size-full items-center justify-center rounded-full bg-[#4285f4] p-[1px]">
                  <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full bg-white">
                    <span className="relative block -top-[1.1px] left-[1.8px] h-[3px] w-[3px] rounded-full bg-[#4285f4]" />
                    <span className="absolute top-0 left-0 h-[3px] w-[7px] bg-[#ea4335] rotate-[45deg] rounded-[1px]" />
                    <span className="absolute top-0 right-0 h-[3px] w-[3px] rounded-full bg-[#fbbc05]" />
                  </span>
                  <span className="absolute top-0 left-0 h-full w-full bg-[#fbbc05] opacity-20 mix-blend-multiply blur-[4px]" />
                </span>
              </span>
              Continue with Google
            </Button>
            <Button variant="outline" className="w-full justify-center items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
              Single Sign-On
            </Button>
          </div>
          <Separator orientation="horizontal" className="my-4">
            or register with email
          </Separator>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <User className="h-4 w-4 shrink-0 text-muted-foreground" />
                Full Name
              </Label>
              <Input type="text" placeholder="Eleanor Vance" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                Email Address
              </Label>
              <Input type="email" placeholder="eleanor.vance@studio.com" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                Password
              </Label>
              <Input type="password" placeholder="At least 8 character" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                Confirm Password
              </Label>
              <Input type="password" placeholder="Repeat password" />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Password Strength</span>
              <span>Entering...</span>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Checkbox id="terms" />
            <Label htmlFor="terms" className="text-xs leading-none">
              I agree to the Terms of Service and acknowledge the peaceful
              <span className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80">data commitment</span>
              outlined in our{" "}
              <span className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80">Privacy Policy</span>
              .
            </Label>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full bg-[#0F766E] text-white">Create Account →</Button>
        </CardFooter>
        <CardFooter className="pt-2">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <span>Already have an account?</span>{" "}
            <span className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80">Sign In</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
