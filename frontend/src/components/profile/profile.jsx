import { LogOut } from "lucide-react"
import { useNavigate } from "react-router"
import { Button } from "../ui/button"

export default function Profile() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate("/login")
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        aria-label="Ahmed's profile"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-sm font-semibold text-white"
      >
        A
      </div>
      <div className="hidden min-w-0 sm:block">
        <p className="truncate text-sm font-medium text-foreground">Ahmed</p>
        <p className="truncate text-xs text-muted-foreground">ahmed@example.com</p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleLogout}
        className="shrink-0"
      >
        <LogOut aria-hidden="true" />
        <span className="hidden sm:inline">Log out</span>
      </Button>
    </div>
  )
}
