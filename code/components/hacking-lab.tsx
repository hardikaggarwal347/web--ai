"use client"

import { useState } from "react"
import { LabScenario } from "./lab-scenario"
import { Card } from "@/components/ui/card"

export interface LabChallenge {
  id: number
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  type:
    | "sql-injection"
    | "xss"
    | "buffer-overflow"
    | "brute-force"
    | "phishing"
    | "privilege-escalation"
    | "network-sniffing"
    | "dos-attack"
  objective: string
  scenario: string
  hints: string[]
  solution: string
  userInput?: string
  completed?: boolean
  score?: number
}

const challenges: LabChallenge[] = [
  {
    id: 1,
    title: "SQL Injection Basics",
    description: "Learn how SQL injection attacks work by breaking into a simple login form",
    difficulty: "beginner",
    type: "sql-injection",
    objective: "Bypass the login using SQL injection",
    scenario: "You have a login form that checks: SELECT * FROM users WHERE username='input' AND password='input'",
    hints: [
      "Try entering ' OR '1'='1 in the username field",
      "SQL injection works by modifying the query structure",
      "Think about how to make the WHERE clause always true",
    ],
    solution: "' OR '1'='1",
    score: 100,
  },
  {
    id: 2,
    title: "XSS Attack Simulation",
    description: "Understand Cross-Site Scripting (XSS) vulnerabilities",
    difficulty: "beginner",
    type: "xss",
    objective: "Inject JavaScript into a vulnerable comment form",
    scenario: "A website accepts user comments without sanitization. Try to inject a script.",
    hints: [
      "XSS involves injecting <script> tags",
      "You can also use <img> tag with onerror event",
      "Try: <img src=x onerror='alert(\"XSS\")'>",
      "Sanitization removes or escapes dangerous HTML",
    ],
    solution: "<img src=x onerror='alert(\"XSS\")'>",
    score: 100,
  },
  {
    id: 3,
    title: "Buffer Overflow Concept",
    description: "Learn how buffer overflows can crash programs and execute code",
    difficulty: "intermediate",
    type: "buffer-overflow",
    objective: "Overflow a buffer with 256+ A characters to trigger an error",
    scenario: "A C program takes user input into a 100-byte buffer without bounds checking",
    hints: [
      "Buffer overflows occur when data exceeds allocated memory",
      "Send more than 100 characters to overflow",
      "Try inputting 256 A's: AAAAAAA...",
      "This can overwrite adjacent memory and crash the program",
    ],
    solution:
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    score: 150,
  },
  {
    id: 4,
    title: "Brute Force Attack",
    description: "Practice brute force password cracking",
    difficulty: "intermediate",
    type: "brute-force",
    objective: "Guess the 4-digit PIN (hint: it's between 0000-9999)",
    scenario: "A system locks after 3 failed attempts on real servers, but you can try here!",
    hints: [
      "Common PINs: 1234, 0000, 1111, 2222, 9999",
      "Start with sequential numbers",
      "Brute force tries all possible combinations",
    ],
    solution: "1234",
    score: 100,
  },
  {
    id: 5,
    title: "Phishing Email Recognition",
    description: "Identify phishing attempts and social engineering",
    difficulty: "beginner",
    type: "phishing",
    objective: "Identify 3 red flags in this suspicious email",
    scenario:
      "Email: 'Dear Customer, Click here to verify your PayPal account immediately or it will be closed. https://paypa1.secure-update.com'",
    hints: [
      "Check sender email address carefully",
      "Look for spelling mistakes in domains",
      "Legitimate companies don't ask for credentials via email",
      "Hover over links to see actual URLs",
    ],
    solution: "spelling,urgency,domain",
    score: 100,
  },
  {
    id: 6,
    title: "Privilege Escalation",
    description: "Learn how to escalate privileges from user to admin",
    difficulty: "intermediate",
    type: "privilege-escalation",
    objective: "Find the admin password hidden in SYSTEM environment variables",
    scenario: "You have access to a system as a regular user. Admin set password in env var (bad practice!)",
    hints: [
      "Environment variables are often exposed",
      "Commands like 'env' or 'set' show variables",
      "Look for variables named ADMIN_PASS, SECRET, etc.",
      "Developers sometimes hardcode credentials",
    ],
    solution: "admin123",
    score: 150,
  },
  {
    id: 7,
    title: "Network Packet Sniffing",
    description: "Understand how packet sniffing works",
    difficulty: "advanced",
    type: "network-sniffing",
    objective: "Capture unencrypted HTTP traffic and extract credentials",
    scenario: "Someone is sending login credentials over unencrypted HTTP",
    hints: [
      "Use tools like Wireshark to capture packets",
      "HTTPS encrypts data, HTTP does not",
      "Look for HTTP headers with 'Authorization'",
      "Unencrypted passwords are vulnerable",
    ],
    solution: "username=admin&password=secret123",
    score: 200,
  },
  {
    id: 8,
    title: "DoS Attack Simulation",
    description: "Understand Denial of Service attacks",
    difficulty: "advanced",
    type: "dos-attack",
    objective: "Understand how flooding requests causes denial of service",
    scenario: "A server can handle 100 requests/second. Send 500 requests to crash it.",
    hints: [
      "DoS works by overwhelming system resources",
      "Too many connections exhaust bandwidth/memory",
      "DDoS uses multiple sources for more impact",
      "Rate limiting and firewalls are defenses",
    ],
    solution: "understood",
    score: 150,
  },
]

export function HackingLab({ user }: { user: { name: string; email: string; level: string } }) {
  const [selectedChallenge, setSelectedChallenge] = useState<LabChallenge | null>(null)
  const [completedChallenges, setCompletedChallenges] = useState<Set<number>>(new Set())
  const [totalScore, setTotalScore] = useState(0)

  const filteredChallenges = challenges.filter((c) => {
    if (user.level === "beginner") return c.difficulty === "beginner"
    if (user.level === "intermediate") return c.difficulty !== "advanced"
    return true
  })

  const handleChallengeComplete = (challengeId: number, score: number) => {
    if (!completedChallenges.has(challengeId)) {
      setCompletedChallenges(new Set([...completedChallenges, challengeId]))
      setTotalScore(totalScore + score)
    }
    setSelectedChallenge(null)
  }

  if (selectedChallenge) {
    return (
      <LabScenario
        challenge={selectedChallenge}
        onComplete={handleChallengeComplete}
        onBack={() => setSelectedChallenge(null)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Hacking Practice Lab</h1>
          <p className="text-lg text-foreground/70">Learn cybersecurity through hands-on attack scenarios</p>
          <div className="mt-4 flex gap-4">
            <div className="px-4 py-2 bg-primary/20 rounded-lg">
              <p className="text-sm text-foreground/60">Completed</p>
              <p className="text-2xl font-bold text-primary">
                {completedChallenges.size}/{filteredChallenges.length}
              </p>
            </div>
            <div className="px-4 py-2 bg-accent/20 rounded-lg">
              <p className="text-sm text-foreground/60">Total Score</p>
              <p className="text-2xl font-bold text-accent">{totalScore}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChallenges.map((challenge) => (
            <Card
              key={challenge.id}
              className="p-4 cursor-pointer hover:bg-card/80 transition-colors border border-border"
              onClick={() => setSelectedChallenge(challenge)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-foreground">{challenge.title}</h3>
                {completedChallenges.has(challenge.id) && (
                  <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded">✓ Done</span>
                )}
              </div>
              <p className="text-sm text-foreground/60 mb-3">{challenge.description}</p>
              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    challenge.difficulty === "beginner"
                      ? "bg-green-500/20 text-green-400"
                      : challenge.difficulty === "intermediate"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {challenge.difficulty}
                </span>
                <span className="text-xs text-accent font-semibold">{challenge.score} pts</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
