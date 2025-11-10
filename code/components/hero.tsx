"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Code2 } from "lucide-react"

interface HeroProps {
  onGetStarted?: () => void
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32 px-4">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-card border border-border rounded-full">
          <span className="text-primary text-sm font-medium">Secure Your Future</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Master Cybersecurity with <span className="text-primary">C & Python</span>
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
          Learn secure coding practices, vulnerability analysis, and penetration testing from industry experts. Build a
          career in cybersecurity with hands-on projects.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" onClick={onGetStarted} className="bg-primary hover:bg-accent text-primary-foreground gap-2">
            Start Learning <ArrowRight size={20} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-card gap-2 bg-transparent"
          >
            <Code2 size={20} /> View Docs
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-border">
          <div>
            <div className="text-3xl font-bold text-primary">500+</div>
            <p className="text-foreground/60 text-sm mt-2">Active Students</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">25+</div>
            <p className="text-foreground/60 text-sm mt-2">Expert Courses</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-3xl font-bold text-primary">4.9★</div>
            <p className="text-foreground/60 text-sm mt-2">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  )
}
