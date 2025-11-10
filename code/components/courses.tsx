"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, BarChart3, CheckCircle } from "lucide-react"
import { EnrollmentModal } from "./enrollment-modal"

const courses = [
  {
    id: 1,
    title: "C Fundamentals for Security",
    description:
      "Master low-level programming concepts essential for cybersecurity. Learn memory management, buffer overflows, and secure coding practices.",
    level: "Beginner",
    duration: "4 weeks",
    students: "1.2k",
    rating: 4.9,
    icon: "⚙️",
    lessons: 24,
    projects: 4,
  },
  {
    id: 2,
    title: "Python Network Security",
    description:
      "Build network security tools with Python. Learn socket programming, packet analysis, and network penetration testing fundamentals.",
    level: "Intermediate",
    duration: "6 weeks",
    students: "2.1k",
    rating: 4.8,
    icon: "🌐",
    lessons: 32,
    projects: 5,
  },
  {
    id: 3,
    title: "Advanced Vulnerability Analysis",
    description:
      "Identify and exploit vulnerabilities. Learn reverse engineering, binary exploitation, and advanced debugging techniques with C.",
    level: "Advanced",
    duration: "8 weeks",
    students: "890",
    rating: 4.9,
    icon: "🔍",
    lessons: 40,
    projects: 6,
  },
  {
    id: 4,
    title: "Python Penetration Testing",
    description:
      "Create automated penetration testing tools. Master ethical hacking, social engineering detection, and security automation.",
    level: "Intermediate",
    duration: "5 weeks",
    students: "1.5k",
    rating: 4.7,
    icon: "🎯",
    lessons: 30,
    projects: 5,
  },
  {
    id: 5,
    title: "Cryptography & Secure Coding",
    description:
      "Understand encryption, hashing, and digital signatures. Implement secure authentication and data protection in both C and Python.",
    level: "Advanced",
    duration: "7 weeks",
    students: "1.1k",
    rating: 4.9,
    icon: "🔐",
    lessons: 38,
    projects: 6,
  },
  {
    id: 6,
    title: "Malware Analysis Essentials",
    description:
      "Analyze and understand malware behavior. Learn static and dynamic analysis techniques using C and Python tools.",
    level: "Advanced",
    duration: "6 weeks",
    students: "756",
    rating: 4.8,
    icon: "🦠",
    lessons: 32,
    projects: 5,
  },
]

interface CoursesProps {
  onEnroll?: (courseId: number, courseData: any) => void
}

export function Courses({ onEnroll }: CoursesProps) {
  const [selectedCourse, setSelectedCourse] = useState<(typeof courses)[0] | null>(null)
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([])

  const handleEnroll = (courseId: number, courseData: any) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId])
    }
    setSelectedCourse(null)
    onEnroll?.(courseId, courseData)
  }

  const groupedCourses = {
    Beginner: courses.filter((c) => c.level === "Beginner"),
    Intermediate: courses.filter((c) => c.level === "Intermediate"),
    Advanced: courses.filter((c) => c.level === "Advanced"),
  }

  return (
    <section id="courses" className="py-20 sm:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Comprehensive Courses</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            From beginner basics to advanced exploitation techniques, learn everything you need for a cybersecurity
            career.
          </p>
        </div>

        {Object.entries(groupedCourses).map(([level, levelCourses]) => (
          <div key={level} className="mb-16">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              {level} Level
              <Badge className="ml-2">{levelCourses.length} Courses</Badge>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {levelCourses.map((course) => (
                <Card
                  key={course.id}
                  className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 flex flex-col"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{course.icon}</div>
                      <Badge variant="outline" className="bg-background">
                        {course.level}
                      </Badge>
                    </div>
                    <CardTitle className="text-foreground">{course.title}</CardTitle>
                    <CardDescription className="text-foreground/60">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Clock size={16} className="text-primary" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Users size={16} className="text-primary" />
                          {course.students}
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">
                          <BarChart3 size={16} className="text-primary" />★ {course.rating}
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">{course.lessons} lessons</div>
                      </div>
                      <div className="pt-2 border-t border-border">
                        <p className="text-sm text-foreground/70">
                          <span className="font-semibold">{course.projects}</span> hands-on projects
                        </p>
                      </div>
                    </div>
                    {enrolledCourses.includes(course.id) ? (
                      <Button
                        disabled
                        className="w-full mt-4 gap-2 bg-green-600/20 text-green-600 hover:bg-green-600/20"
                      >
                        <CheckCircle size={18} />
                        Enrolled
                      </Button>
                    ) : (
                      <Button
                        onClick={() => setSelectedCourse(course)}
                        className="w-full mt-4 bg-primary hover:bg-accent text-primary-foreground"
                      >
                        Enroll Now
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <EnrollmentModal course={selectedCourse} onClose={() => setSelectedCourse(null)} onEnroll={handleEnroll} />
    </section>
  )
}
