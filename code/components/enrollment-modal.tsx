"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Clock, BookOpen, Zap } from "lucide-react"
import { useState } from "react"

interface EnrollmentModalProps {
  course: {
    id: number
    title: string
    level: string
    duration: string
    lessons: number
    projects: number
  } | null
  onClose: () => void
  onEnroll: (courseId: number, courseData: any) => void
}

export function EnrollmentModal({ course, onClose, onEnroll }: EnrollmentModalProps) {
  const [enrolled, setEnrolled] = useState(false)
  const [formData, setFormData] = useState({ email: "", confirmEmail: "" })

  const handleEnroll = () => {
    if (formData.email && formData.email === formData.confirmEmail) {
      setEnrolled(true)
      setTimeout(() => {
        if (course) {
          onEnroll(course.id, {
            courseId: course.id,
            title: course.title,
            level: course.level,
            email: formData.email,
          })
          setFormData({ email: "", confirmEmail: "" })
          setEnrolled(false)
        }
      }, 2000)
    }
  }

  return (
    <Dialog open={!!course} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        {!enrolled ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-foreground">Enroll in {course?.title}</DialogTitle>
              <DialogDescription className="text-foreground/60">
                Join {course?.level.toLowerCase()} level course and start learning today
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Course Preview */}
              <Card className="bg-card border-border">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="text-primary" size={20} />
                    <span className="text-sm text-foreground">{course?.duration}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="text-primary" size={20} />
                    <span className="text-sm text-foreground">{course?.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="text-primary" size={20} />
                    <span className="text-sm text-foreground">{course?.projects} projects</span>
                  </div>
                </CardContent>
              </Card>

              {/* Enrollment Form */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2 bg-background border-border text-foreground"
                  />
                </div>

                <div>
                  <Label htmlFor="confirm-email" className="text-foreground">
                    Confirm Email
                  </Label>
                  <Input
                    id="confirm-email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.confirmEmail}
                    onChange={(e) => setFormData({ ...formData, confirmEmail: e.target.value })}
                    className="mt-2 bg-background border-border text-foreground"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 border-border text-foreground hover:bg-card bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleEnroll}
                  disabled={!formData.email || formData.email !== formData.confirmEmail}
                  className="flex-1 bg-primary hover:bg-accent text-primary-foreground"
                >
                  Complete Enrollment
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <CheckCircle className="text-green-500 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-foreground mb-2">Enrollment Successful!</h3>
            <p className="text-sm text-foreground/60 text-center">
              You're now enrolled in {course?.title}. Starting your challenges...
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
