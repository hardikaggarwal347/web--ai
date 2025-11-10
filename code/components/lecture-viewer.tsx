"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BookOpen, Loader } from "lucide-react"

interface LectureViewerProps {
  courseTitle: string
  level: string
  language: string
  onClose?: () => void
}

export function LectureViewer({ courseTitle, level, language, onClose }: LectureViewerProps) {
  const [lecture, setLecture] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        setError(null)
        const response = await fetch("/api/generate-lectures", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            courseTitle,
            level,
            language,
          }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || `Failed to load lecture (Status: ${response.status})`)
        }

        const data = await response.json()

        if (!data.lecture) {
          throw new Error("No lecture content received")
        }

        setLecture(data.lecture)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load lecture content"
        console.error("[v0] Error loading lecture:", errorMessage)
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLecture()
  }, [courseTitle, level, language])

  return (
    <Card className="bg-card border-border w-full">
      <CardHeader className="sticky top-0 bg-card border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-primary mt-1" />
            <div>
              <CardTitle className="text-foreground">{courseTitle} - Lecture</CardTitle>
              <CardDescription className="text-foreground/60 mt-1">
                {level} Level • {language}
              </CardDescription>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="text-foreground/60 hover:text-foreground transition-colors">
              ✕
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <Loader className="w-8 h-8 text-primary animate-spin mx-auto" />
              <p className="text-foreground/60">Generating lecture content...</p>
            </div>
          </div>
        ) : error ? (
          <div className="space-y-4">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-600">
              <p className="font-semibold mb-1">Error Loading Lecture</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-foreground/80 font-mono text-sm bg-background p-4 rounded-lg border border-border overflow-x-auto">
                {lecture}
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">💡 Learning Tip</h3>
              <p className="text-sm text-foreground/80">
                Use Zarvis to ask questions about any concept you don't understand. The AI assistant is always ready to
                help!
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
