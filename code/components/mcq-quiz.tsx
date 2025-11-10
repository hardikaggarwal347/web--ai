"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle } from "lucide-react"

interface MCQQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "Easy" | "Medium" | "Hard"
  topic: string
  language: "C" | "Python" | "Both"
}

const mcqQuestions: MCQQuestion[] = [
  // C Programming Questions
  {
    id: 1,
    question: "What is the main vulnerability in the strcpy() function in C?",
    options: ["Memory leak", "Buffer overflow", "Null pointer exception", "Stack underflow"],
    correctAnswer: 1,
    explanation: "strcpy() does not check buffer boundaries, making it vulnerable to buffer overflow attacks.",
    difficulty: "Easy",
    topic: "Buffer Security",
    language: "C",
  },
  {
    id: 2,
    question: "Which function is the secure alternative to strcpy()?",
    options: ["strncpy()", "memcpy()", "sprintf()", "gets()"],
    correctAnswer: 0,
    explanation: "strncpy() specifies a maximum number of characters to copy, preventing buffer overflow.",
    difficulty: "Easy",
    topic: "Secure Functions",
    language: "C",
  },
  {
    id: 3,
    question: "What does malloc() return on failure in C?",
    options: ["0", "NULL", "-1", "An exception"],
    correctAnswer: 1,
    explanation: "malloc() returns NULL pointer when memory allocation fails.",
    difficulty: "Easy",
    topic: "Memory Management",
    language: "C",
  },
  {
    id: 4,
    question: "What is pointer arithmetic in C used for?",
    options: ["Mathematical calculations", "Navigating arrays in memory", "String operations", "File I/O"],
    correctAnswer: 1,
    explanation: "Pointer arithmetic allows traversing arrays and data structures efficiently in memory.",
    difficulty: "Medium",
    topic: "Pointers",
    language: "C",
  },
  {
    id: 5,
    question: "What is a stack overflow in C?",
    options: ["Running out of heap memory", "Exceeding the call stack limit", "Integer overflow", "File system full"],
    correctAnswer: 1,
    explanation: "Stack overflow occurs when the call stack exceeds its limit, usually due to infinite recursion.",
    difficulty: "Medium",
    topic: "Memory Management",
    language: "C",
  },
  {
    id: 6,
    question: "What vulnerability can occur with format strings in C?",
    options: ["SQL injection", "Format string attack", "CSRF", "XSS"],
    correctAnswer: 1,
    explanation:
      "Format string attacks exploit improper use of printf() and similar functions, allowing arbitrary memory access.",
    difficulty: "Hard",
    topic: "Input Validation",
    language: "C",
  },
  {
    id: 7,
    question: "What is the purpose of the 'const' keyword in C function parameters?",
    options: ["Speed up execution", "Prevent modification of the parameter", "Reduce memory", "Enable threading"],
    correctAnswer: 1,
    explanation: "'const' prevents accidental modification of function parameters, enhancing code safety.",
    difficulty: "Medium",
    topic: "Code Safety",
    language: "C",
  },
  {
    id: 8,
    question: "Which of the following is NOT a secure practice in C?",
    options: [
      "Using strncpy() instead of strcpy()",
      "Checking malloc() return value",
      "Using gets()",
      "Input validation",
    ],
    correctAnswer: 2,
    explanation: "gets() is deprecated and unsafe because it doesn't limit input length, causing buffer overflow.",
    difficulty: "Medium",
    topic: "Secure Coding",
    language: "C",
  },

  // Python Programming Questions
  {
    id: 9,
    question: "What does pickle.loads() in Python do?",
    options: ["Load a file", "Deserialize Python objects", "Load images", "Parse JSON"],
    correctAnswer: 1,
    explanation: "pickle.loads() deserializes Python objects from bytes. Be careful with untrusted pickle data!",
    difficulty: "Medium",
    topic: "Serialization",
    language: "Python",
  },
  {
    id: 10,
    question: "What is a common security issue with eval() in Python?",
    options: ["Slow performance", "Arbitrary code execution", "Memory leak", "Type error"],
    correctAnswer: 1,
    explanation: "eval() executes arbitrary Python code, making it a major security risk if used with untrusted input.",
    difficulty: "Easy",
    topic: "Code Injection",
    language: "Python",
  },
  {
    id: 11,
    question: "Which library is used for cryptographic operations in Python?",
    options: ["random", "hashlib", "pickle", "json"],
    correctAnswer: 1,
    explanation: "hashlib provides cryptographic hash functions like SHA-256 and MD5 for secure hashing.",
    difficulty: "Easy",
    topic: "Cryptography",
    language: "Python",
  },
  {
    id: 12,
    question: "What does base64 encoding primarily do?",
    options: ["Encrypt data", "Convert binary data to ASCII text", "Compress data", "Delete data"],
    correctAnswer: 1,
    explanation: "Base64 converts binary data to ASCII-safe text format, useful for transmission but NOT encryption.",
    difficulty: "Easy",
    topic: "Encoding",
    language: "Python",
  },
  {
    id: 13,
    question: "What is SQL injection?",
    options: [
      "Injecting SQL statements into database",
      "Executing unauthorized database queries",
      "Both of the above",
      "A Python method",
    ],
    correctAnswer: 2,
    explanation: "SQL injection involves injecting malicious SQL into input fields to execute unauthorized queries.",
    difficulty: "Medium",
    topic: "Web Security",
    language: "Python",
  },
  {
    id: 14,
    question: "How can you prevent SQL injection in Python?",
    options: ["String concatenation", "Parameterized queries", "Removing spaces", "Using raw strings"],
    correctAnswer: 1,
    explanation: "Parameterized queries (prepared statements) safely separate SQL code from data.",
    difficulty: "Medium",
    topic: "Web Security",
    language: "Python",
  },
  {
    id: 15,
    question: "What is the purpose of using os.urandom() in Python?",
    options: [
      "Generate random strings",
      "Generate cryptographically secure random bytes",
      "Read OS info",
      "Delete files",
    ],
    correctAnswer: 1,
    explanation: "os.urandom() generates cryptographically secure random bytes suitable for security operations.",
    difficulty: "Hard",
    topic: "Cryptography",
    language: "Python",
  },
  {
    id: 16,
    question: "What vulnerability is present in this code: input_data = input(); exec(input_data)?",
    options: ["Memory leak", "Arbitrary code execution", "Null pointer", "Stack overflow"],
    correctAnswer: 1,
    explanation:
      "Using exec() with user input allows arbitrary Python code execution, a severe security vulnerability.",
    difficulty: "Hard",
    topic: "Code Injection",
    language: "Python",
  },

  // Both C and Python Questions
  {
    id: 17,
    question: "What is a use-after-free vulnerability?",
    options: [
      "Using a variable after assignment",
      "Accessing memory after it's been freed",
      "Unused functions",
      "Redundant code",
    ],
    correctAnswer: 1,
    explanation: "Use-after-free is accessing memory that has been deallocated, causing crashes or exploits.",
    difficulty: "Hard",
    topic: "Memory Safety",
    language: "Both",
  },
  {
    id: 18,
    question: "What is input validation?",
    options: [
      "Checking if input exists",
      "Verifying input meets expected format and constraints",
      "Converting input types",
      "Storing input in database",
    ],
    correctAnswer: 1,
    explanation: "Input validation ensures user input is safe and conforms to expected patterns.",
    difficulty: "Easy",
    topic: "Security Basics",
    language: "Both",
  },
  {
    id: 19,
    question: "What is the purpose of encryption?",
    options: ["Reduce file size", "Speed up execution", "Protect data confidentiality", "Increase memory usage"],
    correctAnswer: 2,
    explanation: "Encryption protects data confidentiality by converting it into unreadable form.",
    difficulty: "Easy",
    topic: "Cryptography",
    language: "Both",
  },
  {
    id: 20,
    question: "What is a hash function used for?",
    options: [
      "Encrypt data",
      "Generate unique fixed-size representation of data",
      "Compress files",
      "Authenticate users",
    ],
    correctAnswer: 1,
    explanation: "Hash functions create unique, fixed-size outputs from input, useful for data integrity.",
    difficulty: "Medium",
    topic: "Cryptography",
    language: "Both",
  },
  {
    id: 21,
    question: "What is a common attack vector?",
    options: ["Database", "User input", "Hardware", "Operating system"],
    correctAnswer: 1,
    explanation: "User input is a primary attack vector since it's often unvalidated and untrusted.",
    difficulty: "Medium",
    topic: "Attack Vectors",
    language: "Both",
  },
  {
    id: 22,
    question: "What does OWASP top 10 focus on?",
    options: [
      "Best programming languages",
      "Top 10 web application vulnerabilities",
      "Popular frameworks",
      "Hardware components",
    ],
    correctAnswer: 1,
    explanation: "OWASP Top 10 lists the most critical web application security vulnerabilities.",
    difficulty: "Medium",
    topic: "Security Standards",
    language: "Both",
  },
  {
    id: 23,
    question: "What is the difference between authentication and authorization?",
    options: [
      "They are the same",
      "Authentication verifies identity, authorization grants permissions",
      "Authorization comes first",
      "Authentication is for admins only",
    ],
    correctAnswer: 1,
    explanation: "Authentication verifies who you are, while authorization determines what you can do.",
    difficulty: "Easy",
    topic: "Security Concepts",
    language: "Both",
  },
  {
    id: 24,
    question: "What is a brute force attack?",
    options: [
      "Physical attack",
      "Trying all possible password combinations",
      "Malware infection",
      "Social engineering",
    ],
    correctAnswer: 1,
    explanation: "Brute force involves systematically trying all possible password combinations.",
    difficulty: "Easy",
    topic: "Attack Types",
    language: "Both",
  },
]

interface MCQQuizProps {
  level: string
  language: string
  onClose: () => void
}

export function MCQQuiz({ level, language, onClose }: MCQQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  // Filter questions based on level and language
  const filteredQuestions = mcqQuestions.filter((q) => {
    const languageMatch = q.language === language || q.language === "Both"
    const levelMap: Record<string, string[]> = {
      Beginner: ["Easy"],
      Intermediate: ["Easy", "Medium"],
      Advanced: ["Easy", "Medium", "Hard"],
    }
    const levelMatch = levelMap[level]?.includes(q.difficulty) || false
    return languageMatch && levelMatch
  })

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = optionIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmitQuiz = () => {
    let correctCount = 0
    filteredQuestions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++
      }
    })
    setScore(correctCount)
    setShowResults(true)
  }

  if (filteredQuestions.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <p className="text-foreground/60">No questions available for this level and language.</p>
          <Button onClick={onClose} className="mt-4 bg-primary hover:bg-accent text-primary-foreground">
            Close
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (showResults) {
    const percentage = Math.round((score / filteredQuestions.length) * 100)
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Quiz Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">
              {score}/{filteredQuestions.length}
            </div>
            <div className="text-2xl font-semibold text-foreground mb-2">{percentage}%</div>
            <p className="text-foreground/60">
              {percentage >= 80
                ? "Excellent work! You have a strong understanding."
                : percentage >= 60
                  ? "Good job! Keep practicing to improve."
                  : "Keep studying! Review the topics and try again."}
            </p>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredQuestions.map((question, index) => {
              const isCorrect = selectedAnswers[index] === question.correctAnswer
              return (
                <div key={question.id} className="p-3 bg-background rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{question.question}</p>
                      <p className="text-xs text-foreground/60 mt-1">
                        Your answer: {question.options[selectedAnswers[index]] || "Not answered"}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-green-500 mt-1">
                          Correct answer: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => {
                setCurrentQuestion(0)
                setSelectedAnswers([])
                setShowResults(false)
              }}
              className="flex-1 bg-primary hover:bg-accent text-primary-foreground"
            >
              Retake Quiz
            </Button>
            <Button onClick={onClose} variant="outline" className="flex-1 border-border text-foreground bg-transparent">
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const question = filteredQuestions[currentQuestion]
  const isAnswered = selectedAnswers[currentQuestion] !== undefined

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-foreground">Quiz</CardTitle>
            <CardDescription className="text-foreground/60">
              Question {currentQuestion + 1} of {filteredQuestions.length}
            </CardDescription>
          </div>
          <button onClick={onClose} className="text-foreground/60 hover:text-foreground text-lg">
            ✕
          </button>
        </div>
        <div className="w-full bg-background rounded-full h-1 mt-4">
          <div
            className="bg-gradient-to-r from-primary to-accent h-1 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-start gap-3">
          <Badge variant="outline" className="bg-background">
            {question.difficulty}
          </Badge>
          <Badge variant="outline" className="bg-background">
            {question.topic}
          </Badge>
        </div>

        <div>
          <p className="text-lg font-semibold text-foreground mb-6">{question.question}</p>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswers[currentQuestion] === index
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      selectedAnswers[currentQuestion] === index ? "border-primary bg-primary" : "border-border"
                    }`}
                  >
                    {selectedAnswers[currentQuestion] === index && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <span className="text-foreground">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="flex-1 border-border text-foreground bg-transparent"
          >
            Previous
          </Button>
          {currentQuestion === filteredQuestions.length - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              disabled={!isAnswered}
              className="flex-1 bg-primary hover:bg-accent text-primary-foreground"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button onClick={handleNext} className="flex-1 bg-primary hover:bg-accent text-primary-foreground">
              Next
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
