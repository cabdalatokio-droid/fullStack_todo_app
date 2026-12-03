import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Mail, Lock } from "lucide-react"

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to access your workspace and tasks.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4">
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
              <Input type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <input id="remember" type="checkbox" className="h-4 w-4 shrink-0 rounded border-input" />
              <label htmlFor="remember" className="text-xs text-muted-foreground">
                Remember me
              </label>
            </div>
            <a href="#" className="text-xs text-primary underline underline-offset-4 hover:text-primary/80">
              Forgot password?
            </a>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full bg-[#0F766E] text-white">Sign In →</Button>
        </CardFooter>
        <CardFooter className="pt-2">
          <div className="flex items-center justify-center text-sm text-muted-foreground">
            <span>Don't have an account?</span>{" "}
            <a href="#" className="text-primary cursor-pointer underline underline-offset-4 hover:text-primary/80">
              Sign Up
            </a>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
