"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { PenSquare } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()
  const { isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <nav className="border-b bg-gradient-to-r from-primary/5 via-background to-secondary/5 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <div className="rounded-lg bg-gradient-to-br from-primary to-secondary p-2">
              <PenSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">BlogApp</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <Button asChild variant={isActive("/") ? "secondary" : "ghost"} className="font-medium">
              <Link href="/">Blogs</Link>
            </Button>

            {isAuthenticated && (
              <>
                <Button asChild variant={isActive("/my-blogs") ? "secondary" : "ghost"} className="font-medium">
                  <Link href="/my-blogs">My Blogs</Link>
                </Button>
                <Button asChild variant={isActive("/account") ? "secondary" : "ghost"} className="font-medium">
                  <Link href="/account">Account</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <Button onClick={handleLogout} variant="outline" className="font-medium bg-transparent">
              Logout
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" className="font-medium">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild className="bg-gradient-to-r from-primary to-secondary font-medium">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
