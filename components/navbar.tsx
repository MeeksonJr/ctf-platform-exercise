import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"
import { logout } from "@/app/actions/auth"
import { Flag, Shield, Trophy, LogOut, User, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"

export async function Navbar() {
  const user = await getCurrentUser()

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-primary">
              <Terminal className="h-6 w-6" />
              <span className="text-lg font-bold">CTF Platform</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/challenges"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Flag className="h-4 w-4" />
                Challenges
              </Link>
              <Link
                href="/leaderboard"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Trophy className="h-4 w-4" />
                Leaderboard
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{user.username}</span>
                  {user.role === "admin" && (
                    <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">Admin</span>
                  )}
                </div>
                <form action={logout}>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
