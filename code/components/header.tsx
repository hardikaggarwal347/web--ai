"use client"

import { useState } from "react"
import { Menu, X, LogOut, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  user?: { name: string; email: string; level: string } | null
  onSignUpClick?: () => void
  onLoginClick?: () => void
  onLogout?: () => void
  timeSpent?: number // Added optional timeSpent prop in hours
  enrolledCoursesCount?: number // Added enrolled courses count prop
}

export function Header({ user, onSignUpClick, onLoginClick, onLogout, timeSpent, enrolledCoursesCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const formatTimeSpent = (hours: number) => {
    if (hours === 0) return "0m"
    const wholeHours = Math.floor(hours)
    const minutes = Math.round((hours - wholeHours) * 60)
    if (wholeHours === 0) return `${minutes}m`
    if (minutes === 0) return `${wholeHours}h`
    return `${wholeHours}h ${minutes}m`
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">⚔</span>
          </div>
          <span className="text-xl font-bold text-foreground hidden sm:inline">CyberLearn</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#courses" className="text-foreground hover:text-primary transition">
            Courses
          </a>
          <a href="#features" className="text-foreground hover:text-primary transition">
            Features
          </a>
          <a href="#" className="text-foreground hover:text-primary transition">
            Docs
          </a>
          {user ? (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-foreground/60">{user.level}</p>
                {/* Display enrolled courses count */}
                {enrolledCoursesCount !== undefined && (
                  <p className="text-xs text-accent font-medium">Enrolled: {enrolledCoursesCount}</p>
                )}
                {timeSpent !== undefined && (
                  <p className="text-xs text-primary font-medium">Time: {formatTimeSpent(timeSpent)}</p>
                )}
              </div>
              <Button
                onClick={onLogout}
                variant="outline"
                className="border-border text-foreground hover:bg-card gap-2 bg-transparent"
              >
                <LogOut size={18} /> Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Button
                onClick={onLoginClick}
                variant="outline"
                className="border-border text-foreground hover:bg-card gap-2 bg-transparent"
              >
                <LogIn size={18} /> Login
              </Button>
              <Button onClick={onSignUpClick} className="bg-primary hover:bg-accent text-primary-foreground">
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-card border-b border-border p-4 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#courses" className="text-foreground hover:text-primary transition">
                Courses
              </a>
              <a href="#features" className="text-foreground hover:text-primary transition">
                Features
              </a>
              <a href="#" className="text-foreground hover:text-primary transition">
                Docs
              </a>
              {user ? (
                <>
                  <div className="py-2 border-t border-border">
                    <p className="text-sm font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-foreground/60 mb-3">{user.email}</p>
                    {/* Display enrolled courses count in mobile menu */}
                    {enrolledCoursesCount !== undefined && (
                      <p className="text-xs text-accent font-medium mb-3">Enrolled: {enrolledCoursesCount}</p>
                    )}
                    {timeSpent !== undefined && (
                      <p className="text-xs text-primary font-medium mb-3">Time: {formatTimeSpent(timeSpent)}</p>
                    )}
                    <Button
                      onClick={() => {
                        onLogout?.()
                        setIsOpen(false)
                      }}
                      variant="outline"
                      className="w-full border-border text-foreground hover:bg-card gap-2"
                    >
                      <LogOut size={18} /> Logout
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-2 border-t border-border">
                  <Button
                    onClick={() => {
                      onLoginClick?.()
                      setIsOpen(false)
                    }}
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-card"
                  >
                    <LogIn size={18} /> Login
                  </Button>
                  <Button
                    onClick={() => {
                      onSignUpClick?.()
                      setIsOpen(false)
                    }}
                    className="w-full bg-primary hover:bg-accent text-primary-foreground"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
