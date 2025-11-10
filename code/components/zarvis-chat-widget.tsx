"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { MessageCircle, X, Send } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

interface ZarvisChatWidgetProps {
  problemCode?: string
  problemLanguage?: string
  courseContext?: string
  selectedProblem?: {
    id: number
    title: string
    description: string
    starterCode: string
  }
}

export function ZarvisChatWidget({
  problemCode,
  problemLanguage = "C/Python",
  courseContext = "cybersecurity learning",
  selectedProblem,
}: ZarvisChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(() => {
    const greeting = selectedProblem
      ? `Hello! I'm Zarvis. I see you're working on "${selectedProblem.title}". I can help you understand the requirements, provide hints without giving away the solution, explain code concepts, debug errors, and walk you through the approach step-by-step. What do you need help with?`
      : "Hello! I'm Zarvis, your AI-powered cybersecurity learning assistant. I can help you with:\n\n• Programming concepts (C & Python)\n• Cybersecurity principles\n• Problem-solving and debugging\n• Code explanations\n\nWhat would you like to learn about?"
    return [{ id: "1", role: "assistant", content: greeting }]
  })
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/zarvis-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          courseContext,
          problemCode,
          problemLanguage,
          selectedProblem,
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const data = await response.json()
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content || "I apologize, I couldn't process that request.",
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.log("[v0] Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 p-4 bg-primary hover:bg-accent text-primary-foreground rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Open Zarvis chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-40 w-96 max-h-96 flex flex-col shadow-xl border border-border bg-card">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent p-4 text-primary-foreground rounded-t-lg">
            <h3 className="font-bold text-lg">Zarvis - Learning Assistant</h3>
            <p className="text-sm opacity-90">
              {selectedProblem
                ? "Problem Help: " + selectedProblem.title
                : "Ask me anything about C, Python & Cybersecurity"}
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <div
                      className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 bg-card rounded-b-lg">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Zarvis..."
                disabled={isLoading}
                className="bg-background"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                size="sm"
                className="bg-primary hover:bg-accent"
              >
                <Send size={16} />
              </Button>
            </form>
          </div>
        </Card>
      )}
    </>
  )
}
