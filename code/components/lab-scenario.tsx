"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import type { LabChallenge } from "./hacking-lab"

interface LabScenarioProps {
  challenge: LabChallenge
  onComplete: (id: number, score: number) => void
  onBack: () => void
}

export function LabScenario({ challenge, onComplete, onBack }: LabScenarioProps) {
  const [userAnswer, setUserAnswer] = useState("")
  const [feedback, setFeedback] = useState<{ type: "success" | "error" | "hint"; message: string } | null>(null)
  const [hintIndex, setHintIndex] = useState(0)
  const [completed, setCompleted] = useState(false)

  const checkAnswer = () => {
    if (userAnswer.toLowerCase().includes(challenge.solution.toLowerCase())) {
      setFeedback({ type: "success", message: "Correct! You've successfully completed this challenge." })
      setCompleted(true)
    } else {
      setFeedback({ type: "error", message: "Not quite right. Try again or ask for a hint." })
    }
  }

  const showHint = () => {
    if (hintIndex < challenge.hints.length) {
      setFeedback({ type: "hint", message: challenge.hints[hintIndex] })
      setHintIndex(hintIndex + 1)
    } else {
      setFeedback({ type: "hint", message: "No more hints available. Try your best!" })
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
        >
          ← Back to Lab
        </button>

        <Card className="p-6 mb-6 border border-border">
          <h1 className="text-3xl font-bold text-foreground mb-2">{challenge.title}</h1>
          <div className="flex gap-4 mb-6">
            <span
              className={`text-sm px-3 py-1 rounded ${
                challenge.difficulty === "beginner"
                  ? "bg-green-500/20 text-green-400"
                  : challenge.difficulty === "intermediate"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-red-500/20 text-red-400"
              }`}
            >
              {challenge.difficulty.toUpperCase()}
            </span>
            <span className="text-sm px-3 py-1 rounded bg-accent/20 text-accent">{challenge.score} points</span>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 mb-6 border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">Objective</h2>
              <p className="text-foreground/80 mb-6">{challenge.objective}</p>

              <h2 className="text-xl font-semibold text-foreground mb-4">Scenario</h2>
              <div className="bg-card/50 p-4 rounded-lg mb-6 border border-border/50">
                <p className="text-foreground/80 font-mono text-sm">{challenge.scenario}</p>
              </div>

              <h2 className="text-xl font-semibold text-foreground mb-4">Your Answer</h2>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={completed}
                placeholder="Enter your payload, injection, or answer here..."
                className="w-full h-32 p-4 bg-input text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              />

              {feedback && (
                <div
                  className={`mt-4 p-4 rounded-lg ${
                    feedback.type === "success"
                      ? "bg-green-500/20 border border-green-500/50 text-green-400"
                      : feedback.type === "error"
                        ? "bg-red-500/20 border border-red-500/50 text-red-400"
                        : "bg-blue-500/20 border border-blue-500/50 text-blue-400"
                  }`}
                >
                  <p className="font-semibold">
                    {feedback.type === "success" ? "✓ Success!" : feedback.type === "error" ? "✗ Try Again" : "💡 Hint"}
                  </p>
                  <p className="text-sm mt-1">{feedback.message}</p>
                </div>
              )}

              <div className="flex gap-4 mt-6">
                <button
                  onClick={checkAnswer}
                  disabled={completed || !userAnswer.trim()}
                  className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                >
                  {completed ? "✓ Completed" : "Submit Answer"}
                </button>
                <button
                  onClick={showHint}
                  disabled={completed}
                  className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                >
                  Get Hint ({hintIndex}/{challenge.hints.length})
                </button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 border border-border sticky top-4">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-foreground/60 mb-1">Attack Type</p>
                  <p className="font-mono text-foreground">{challenge.type.replace("-", " ")}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-1">Points</p>
                  <p className="font-semibold text-accent">{challenge.score}</p>
                </div>
                <div className="bg-card/50 p-3 rounded-lg border border-border/50">
                  <p className="text-xs text-foreground/60 mb-2">Available Hints</p>
                  <p className="text-sm text-foreground">{challenge.hints.length} hints available</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
