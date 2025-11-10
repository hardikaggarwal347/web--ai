"use client"
import { BookOpen, Code, Trophy, BarChart3 } from "lucide-react"

interface UserDashboardProps {
  user: { name: string; email: string; level: string }
  timeSpent?: number // Added optional timeSpent prop
  enrolledCoursesCount?: number // Added enrolled courses count prop
  onLabClick?: () => void // Added onLabClick prop
}

export function UserDashboard({ user, timeSpent, enrolledCoursesCount, onLabClick }: UserDashboardProps) {
  const formatTimeSpent = (hours: number) => {
    if (hours === 0) return "0"
    const wholeHours = Math.floor(hours)
    const minutes = Math.round((hours - wholeHours) * 60)
    if (wholeHours === 0) return `${minutes}m`
    if (minutes === 0) return `${wholeHours}h`
    return `${wholeHours}h ${minutes}m`
  }

  return (
    <section className="py-16 px-4 bg-card/50 border-b border-border">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">
            Welcome back, <span className="text-primary">{user.name}!</span>
          </h2>
          <p className="text-foreground/70">
            {user.email} • Level: <span className="font-semibold capitalize text-primary">{user.level}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground/70">Courses Enrolled</h3>
              <BookOpen size={20} className="text-primary" />
            </div>
            {/* Display actual enrolled courses count */}
            <p className="text-3xl font-bold text-foreground">{enrolledCoursesCount || 0}</p>
          </div>

          <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground/70">Completed</h3>
              <Trophy size={20} className="text-accent" />
            </div>
            <p className="text-3xl font-bold text-foreground">0</p>
          </div>

          <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground/70">Time Spent</h3>
              <Code size={20} className="text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">
              {timeSpent !== undefined ? formatTimeSpent(timeSpent) : "0"}
            </p>
          </div>

          <div className="bg-background border border-border rounded-lg p-6 hover:border-primary transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground/70">Progress</h3>
              <BarChart3 size={20} className="text-accent" />
            </div>
            <p className="text-3xl font-bold text-foreground">0%</p>
          </div>
        </div>

        {/* Quick Start */}
        <div className="bg-background border border-border rounded-lg p-8">
          <h3 className="text-xl font-bold text-foreground mb-6">Quick Start Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Choose a Course</h4>
                <p className="text-sm text-foreground/70">Browse our collection of C and Python courses</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Learn & Practice</h4>
                <p className="text-sm text-foreground/70">Follow tutorials and complete hands-on exercises</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Build Projects</h4>
                <p className="text-sm text-foreground/70">Create real-world security projects for your portfolio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
