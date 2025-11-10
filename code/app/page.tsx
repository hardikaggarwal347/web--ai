"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Courses } from "@/components/courses"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { SignUpModal } from "@/components/sign-up-modal"
import { LoginModal } from "@/components/login-modal"
import { UserDashboard } from "@/components/user-dashboard"
import { ProblemsDashboard } from "@/components/problems-dashboard"
import { ZarvisChatWidget } from "@/components/zarvis-chat-widget"
import { HackingLab } from "@/components/hacking-lab"

export default function Home() {
  const [user, setUser] = useState<{ name: string; email: string; level: string } | null>(null)
  const [showSignUp, setShowSignUp] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [enrolledCourse, setEnrolledCourse] = useState<any>(null)
  const [timeSpent, setTimeSpent] = useState(0) // Added time tracking state in hours
  const [showLab, setShowLab] = useState(false) // added lab state
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]) // added state to track all enrolled courses

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user")
      const savedTimeSpent = localStorage.getItem("timeSpent")
      const lastActiveTime = localStorage.getItem("lastActiveTime")
      const savedEnrolledCourses = localStorage.getItem("enrolledCourses") // load enrolled courses from localStorage

      if (stored) {
        setUser(JSON.parse(stored))

        const currentTime = Date.now()
        const lastTime = lastActiveTime ? Number.parseInt(lastActiveTime) : currentTime
        const timeDiffMs = currentTime - lastTime
        const timeDiffHours = timeDiffMs / (1000 * 60 * 60)
        const accumulatedTime = (savedTimeSpent ? Number.parseFloat(savedTimeSpent) : 0) + timeDiffHours
        setTimeSpent(accumulatedTime)
        localStorage.setItem("timeSpent", accumulatedTime.toString())
      }
      if (savedEnrolledCourses) {
        setEnrolledCourses(JSON.parse(savedEnrolledCourses))
      }
      localStorage.setItem("lastActiveTime", Date.now().toString())
    }
  }, [])

  useEffect(() => {
    if (!user) return

    const interval = setInterval(() => {
      setTimeSpent((prev) => {
        const newTime = prev + 1 / 60 // Add 1 minute in hours
        localStorage.setItem("timeSpent", newTime.toString())
        return newTime
      })
    }, 60000) // Update every 60 seconds

    return () => clearInterval(interval)
  }, [user])

  useEffect(() => {
    const handleActivity = () => {
      if (user) {
        localStorage.setItem("lastActiveTime", Date.now().toString())
      }
    }

    window.addEventListener("mousemove", handleActivity)
    window.addEventListener("keydown", handleActivity)
    window.addEventListener("click", handleActivity)

    return () => {
      window.removeEventListener("mousemove", handleActivity)
      window.removeEventListener("keydown", handleActivity)
      window.removeEventListener("click", handleActivity)
    }
  }, [user])

  const handleSignUp = (userData: { name: string; email: string; level: string }) => {
    setUser(userData)
    setShowSignUp(false)
    setTimeSpent(0) // Reset time when signing up
    setEnrolledCourses([]) // reset enrolled courses on signup
    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("timeSpent", "0")
    localStorage.setItem("enrolledCourses", JSON.stringify([]))
    localStorage.setItem("lastActiveTime", Date.now().toString())
  }

  const handleLogin = (userData: { name: string; email: string; level: string }) => {
    setUser(userData)
    setShowLogin(false)
    localStorage.setItem("user", JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setEnrolledCourse(null)
    setTimeSpent(0)
    setEnrolledCourses([]) // clear enrolled courses on logout
    localStorage.removeItem("user")
    localStorage.removeItem("timeSpent")
    localStorage.removeItem("lastActiveTime")
    localStorage.removeItem("enrolledCourses")
  }

  const handleEnroll = (courseId: number, courseData: any) => {
    setEnrolledCourse(courseData)
    const updatedCourses = [...enrolledCourses, courseData] // track enrolled course and save to localStorage
    setEnrolledCourses(updatedCourses)
    localStorage.setItem("enrolledCourses", JSON.stringify(updatedCourses))
  }

  if (showLab && user) {
    return (
      <main className="min-h-screen bg-background">
        <Header
          user={user}
          onSignUpClick={() => setShowSignUp(true)}
          onLoginClick={() => setShowLogin(true)}
          onLogout={handleLogout}
          timeSpent={timeSpent}
        />
        <button
          onClick={() => setShowLab(false)}
          className="fixed top-20 left-4 z-40 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors"
        >
          ← Back to Dashboard
        </button>
        <HackingLab user={user} />
        <Footer />
        <ZarvisChatWidget />
      </main>
    )
  }

  if (enrolledCourse && user) {
    return (
      <main className="min-h-screen bg-background">
        <Header
          user={user}
          onSignUpClick={() => setShowSignUp(true)}
          onLoginClick={() => setShowLogin(true)}
          onLogout={handleLogout}
          timeSpent={timeSpent}
        />
        <button
          onClick={() => setEnrolledCourse(null)}
          className="fixed top-20 left-4 z-40 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors"
        >
          ← Back to Courses
        </button>
        <ProblemsDashboard course={enrolledCourse} user={user} onLabClick={() => setShowLab(true)} />
        <Footer />
        <ZarvisChatWidget />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header
        user={user}
        onSignUpClick={() => setShowSignUp(true)}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
        timeSpent={user ? timeSpent : undefined}
        enrolledCoursesCount={user ? enrolledCourses.length : 0} // pass enrolled courses count to header
      />
      {user ? (
        <>
          <UserDashboard
            user={user}
            timeSpent={timeSpent}
            enrolledCoursesCount={enrolledCourses.length} // pass enrolled courses count to user dashboard
            onLabClick={() => setShowLab(true)}
          />
          <Courses onEnroll={handleEnroll} />
          <Features />
        </>
      ) : (
        <>
          <Hero onGetStarted={() => setShowSignUp(true)} />
          <Courses onEnroll={handleEnroll} />
          <Features />
        </>
      )}
      <Footer />
      <SignUpModal open={showSignUp} onClose={() => setShowSignUp(false)} onSignUp={handleSignUp} />
      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
      <ZarvisChatWidget />
    </main>
  )
}
