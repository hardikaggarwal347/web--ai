"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Code2 } from "lucide-react"
import { ZarvisAssistant } from "./zarvis-assistant"
import { MCQQuiz } from "./mcq-quiz"
import { WrittenLectures } from "./written-lectures"
import { ZarvisChatWidget } from "./zarvis-chat-widget"

interface Problem {
  id: number
  title: string
  description: string
  difficulty: string
  language: string
  starterCode: string
  solved?: boolean
}

const problemsData: Record<string, Problem[]> = {
  "C-Beginner": [
    {
      id: 1,
      title: "Basic Input/Output",
      description: "Write a program that reads a user name and prints a security greeting.",
      difficulty: "Easy",
      language: "C",
      starterCode: `#include <stdio.h>\n\nint main() {\n    char name[100];\n    printf("Enter your name: ");\n    // TODO: Read the name\n    // TODO: Print greeting\n    return 0;\n}`,
      solved: false,
    },
    {
      id: 2,
      title: "String Length Validation",
      description: "Create a program to validate password length (minimum 8 characters).",
      difficulty: "Easy",
      language: "C",
      starterCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char password[100];\n    printf("Enter password: ");\n    scanf("%s", password);\n    // TODO: Check length and validate\n    return 0;\n}`,
      solved: false,
    },
    {
      id: 3,
      title: "Memory Allocation",
      description: "Allocate memory for a string and implement proper cleanup.",
      difficulty: "Medium",
      language: "C",
      starterCode: `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main() {\n    // TODO: Allocate memory dynamically\n    // TODO: Store a string\n    // TODO: Free the memory\n    return 0;\n}`,
      solved: false,
    },
  ],
  "C-Intermediate": [
    {
      id: 4,
      title: "Buffer Overflow Detection",
      description: "Create a secure string copy function that prevents buffer overflow.",
      difficulty: "Medium",
      language: "C",
      starterCode: `#include <stdio.h>\n#include <string.h>\n\nvoid secure_copy(char *dest, const char *src, size_t size) {\n    // TODO: Implement safe string copy\n}\n\nint main() {\n    char buffer[50];\n    // Test the function\n    return 0;\n}`,
      solved: false,
    },
    {
      id: 5,
      title: "File Encryption",
      description: "Implement basic file encryption using XOR cipher.",
      difficulty: "Medium",
      language: "C",
      starterCode: `#include <stdio.h>\n\nvoid encrypt_file(FILE *input, FILE *output, char key) {\n    // TODO: Read bytes and encrypt with XOR\n}\n\nint main() {\n    // TODO: Open files and call encrypt\n    return 0;\n}`,
      solved: false,
    },
    {
      id: 6,
      title: "Pointer Arithmetic",
      description: "Work with pointer arithmetic to traverse and modify data.",
      difficulty: "Hard",
      language: "C",
      starterCode: `#include <stdio.h>\n\nint main() {\n    int arr[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\n    int *ptr = arr;\n    // TODO: Use pointer arithmetic to reverse array\n    return 0;\n}`,
      solved: false,
    },
  ],
  "C-Advanced": [
    {
      id: 7,
      title: "Binary Exploitation",
      description: "Analyze and exploit a vulnerable C program.",
      difficulty: "Hard",
      language: "C",
      starterCode: `#include <stdio.h>\n#include <string.h>\n\nvoid vulnerable_function(char *input) {\n    char buffer[32];\n    strcpy(buffer, input); // Vulnerable!\n}\n\nint main(int argc, char *argv[]) {\n    if (argc > 1) {\n        vulnerable_function(argv[1]);\n    }\n    return 0;\n}`,
      solved: false,
    },
    {
      id: 8,
      title: "Socket Programming",
      description: "Create a secure socket server with proper error handling.",
      difficulty: "Hard",
      language: "C",
      starterCode: `#include <stdio.h>\n#include <sys/socket.h>\n#include <netinet/in.h>\n\nint main() {\n    int server_socket = socket(AF_INET, SOCK_STREAM, 0);\n    // TODO: Bind, listen, and accept connections\n    return 0;\n}`,
      solved: false,
    },
  ],
  "Python-Beginner": [
    {
      id: 9,
      title: "Password Validator",
      description: "Write a function to validate password strength.",
      difficulty: "Easy",
      language: "Python",
      starterCode: `def validate_password(password):\n    """Check if password meets security requirements"""\n    # TODO: Check length >= 8\n    # TODO: Check for uppercase\n    # TODO: Check for numbers\n    pass\n\n# Test the function\nprint(validate_password("Secure123"))`,
      solved: false,
    },
    {
      id: 10,
      title: "String Encryption",
      description: "Implement a simple Caesar cipher.",
      difficulty: "Easy",
      language: "Python",
      starterCode: `def caesar_encrypt(text, shift):\n    """Encrypt text using Caesar cipher"""\n    result = \"\"\n    # TODO: Shift each character\n    return result\n\nprint(caesar_encrypt("HELLO", 3))`,
      solved: false,
    },
  ],
  "Python-Intermediate": [
    {
      id: 11,
      title: "Network Scanner",
      description: "Create a simple port scanner using Python sockets.",
      difficulty: "Medium",
      language: "Python",
      starterCode: `import socket\n\ndef scan_port(host, port):\n    """Check if a port is open"""\n    try:\n        # TODO: Create socket and attempt connection\n        pass\n    except:\n        pass\n\n# Scan common ports\nfor port in [22, 80, 443, 3306]:\n    scan_port("localhost", port)`,
      solved: false,
    },
    {
      id: 12,
      title: "Hash Cracker",
      description: "Implement a simple password hash validator.",
      difficulty: "Medium",
      language: "Python",
      starterCode: `import hashlib\n\ndef verify_hash(password, hash_value):\n    """Verify if password matches the hash"""\n    # TODO: Hash the password\n    # TODO: Compare with provided hash\n    pass\n\n# Test\npass_hash = hashlib.sha256(b"secret123").hexdigest()\nprint(verify_hash("secret123", pass_hash))`,
      solved: false,
    },
  ],
  "Python-Advanced": [
    {
      id: 13,
      title: "Malware Analysis",
      description: "Analyze file behavior and detect suspicious patterns.",
      difficulty: "Hard",
      language: "Python",
      starterCode: `import os\nimport hashlib\n\ndef analyze_file(filepath):\n    """Analyze file for suspicious behavior"""\n    # TODO: Calculate file hash\n    # TODO: Check file size\n    # TODO: Scan for known malware signatures\n    pass\n\nanalyze_file("sample.exe")`,
      solved: false,
    },
    {
      id: 14,
      title: "Packet Sniffer",
      description: "Create a network packet sniffer with protocol analysis.",
      difficulty: "Hard",
      language: "Python",
      starterCode: `from scapy.all import sniff, IP, TCP\n\ndef packet_callback(packet):\n    """Process captured packets"""\n    if IP in packet:\n        # TODO: Extract IP layer info\n        # TODO: Extract TCP layer info\n        pass\n\n# Start sniffing\nsniff(prn=packet_callback, count=10)`,
      solved: false,
    },
  ],
}

interface ProblemsDashboardProps {
  course: {
    id: number
    title: string
    level: string
  }
  user: { name: string; email: string; level: string }
}

export function ProblemsDashboard({ course, user }: ProblemsDashboardProps) {
  const [solvedProblems, setSolvedProblems] = useState<number[]>([])
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [showZarvis, setShowZarvis] = useState(false)
  const [showWrittenLecture, setShowWrittenLecture] = useState(false)
  const [showMCQ, setShowMCQ] = useState(false)

  // Determine language and get problems
  const language = course.title.includes("C") ? "C" : "Python"
  const problemKey = `${language}-${course.level}`
  const problems = problemsData[problemKey] || []

  const handleSolveProblem = (problemId: number) => {
    if (!solvedProblems.includes(problemId)) {
      setSolvedProblems([...solvedProblems, problemId])
    }
  }

  const progressPercentage = problems.length > 0 ? Math.round((solvedProblems.length / problems.length) * 100) : 0

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Lecture, MCQ and Zarvis buttons */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{course.title}</h1>
              <p className="text-foreground/60">
                Hello <span className="font-semibold text-primary">{user.name}</span>! Complete coding challenges to
                master {language} security concepts.
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setShowWrittenLecture(true)}
                className="bg-primary hover:bg-accent text-primary-foreground"
              >
                📚 View Lecture
              </Button>
              <Button onClick={() => setShowMCQ(true)} className="bg-accent hover:bg-primary text-accent-foreground">
                ❓ Take Quiz
              </Button>
              <Button onClick={() => setShowZarvis(true)} className="bg-accent hover:bg-primary text-accent-foreground">
                🤖 Ask Zarvis
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Course Progress</span>
              <span className="text-sm font-semibold text-primary">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-xs text-foreground/60 mt-2">
              {solvedProblems.length} of {problems.length} problems completed
            </p>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Problems section */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {problems.map((problem) => (
                <Card
                  key={problem.id}
                  className={`bg-card border-border cursor-pointer transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 ${
                    solvedProblems.includes(problem.id) ? "opacity-60" : ""
                  }`}
                  onClick={() => setSelectedProblem(problem)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Code2 size={24} className="text-primary" />
                      {solvedProblems.includes(problem.id) && <CheckCircle size={20} className="text-green-500" />}
                    </div>
                    <CardTitle className="text-foreground">{problem.title}</CardTitle>
                    <CardDescription className="text-foreground/60">{problem.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2 items-center">
                      <Badge
                        variant={
                          problem.difficulty === "Easy"
                            ? "default"
                            : problem.difficulty === "Medium"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {problem.difficulty}
                      </Badge>
                      <Badge variant="outline" className="bg-background">
                        {problem.language}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Problem Detail Modal */}
            {selectedProblem && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <Card className="bg-card border-border max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <CardHeader className="sticky top-0 bg-card border-b border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-foreground">{selectedProblem.title}</CardTitle>
                        <CardDescription className="text-foreground/60 mt-1">
                          {selectedProblem.description}
                        </CardDescription>
                      </div>
                      <button
                        onClick={() => setSelectedProblem(null)}
                        className="text-foreground/60 hover:text-foreground"
                      >
                        ✕
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    <div className="flex gap-2">
                      <Badge
                        variant={
                          selectedProblem.difficulty === "Easy"
                            ? "default"
                            : selectedProblem.difficulty === "Medium"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {selectedProblem.difficulty}
                      </Badge>
                      <Badge variant="outline" className="bg-background">
                        {selectedProblem.language}
                      </Badge>
                      {solvedProblems.includes(selectedProblem.id) && (
                        <Badge className="bg-green-600/20 text-green-600 border-green-600/30">✓ Solved</Badge>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Starter Code</h3>
                      <div className="bg-background border border-border rounded-lg p-4 overflow-x-auto">
                        <pre className="text-sm text-foreground/80 font-mono whitespace-pre-wrap break-words">
                          {selectedProblem.starterCode}
                        </pre>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => {
                          handleSolveProblem(selectedProblem.id)
                          setSelectedProblem(null)
                        }}
                        disabled={solvedProblems.includes(selectedProblem.id)}
                        className="flex-1 bg-primary hover:bg-accent text-primary-foreground"
                      >
                        {solvedProblems.includes(selectedProblem.id) ? "✓ Problem Solved" : "Mark as Solved"}
                      </Button>
                      <Button
                        onClick={() => setSelectedProblem(null)}
                        variant="outline"
                        className="border-border text-foreground hover:bg-card bg-transparent"
                      >
                        Close
                      </Button>
                    </div>

                    {/* Zarvis helper directly in problem modal */}
                    <div className="border-t border-border pt-4">
                      <p className="text-sm text-foreground/60 mb-2">Need help?</p>
                      <ZarvisChatWidget
                        problemCode={selectedProblem.starterCode}
                        problemLanguage={selectedProblem.language}
                        courseContext={`${course.title} - ${course.level} Level`}
                        selectedProblem={selectedProblem}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Sidebar for Written Lectures, Zarvis, and MCQ */}
          <div className="lg:col-span-1 space-y-4">
            {showMCQ && <MCQQuiz level={course.level} language={language} onClose={() => setShowMCQ(false)} />}
            {showZarvis && (
              <ZarvisAssistant
                courseContext={`${course.title} - ${course.level} Level`}
                onClose={() => setShowZarvis(false)}
              />
            )}
            {showWrittenLecture && (
              <WrittenLectures
                courseTitle={course.title}
                level={course.level}
                language={language}
                onClose={() => setShowWrittenLecture(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
