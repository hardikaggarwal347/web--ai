"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react"

interface WrittenLecturesProps {
  courseTitle: string
  level: string
  language: string
  onClose?: () => void
}

interface LectureSection {
  title: string
  content: string
  codeExample?: string
}

const lectureContent: Record<string, Record<string, LectureSection[]>> = {
  C: {
    Beginner: [
      {
        title: "Introduction to C Programming",
        content:
          "C is a powerful procedural programming language that provides direct memory access through pointers. Understanding C is crucial for cybersecurity as many vulnerabilities like buffer overflows stem from improper memory management. This course will teach you fundamentals of C including variables, functions, and arrays.",
        codeExample: `#include <stdio.h>\n\nint main() {\n    printf("Hello, Cybersecurity!\\n");\n    return 0;\n}`,
      },
      {
        title: "Variables and Data Types",
        content:
          "C has several fundamental data types: int (integers), float (decimals), char (single character), and double (double precision floats). Understanding data types is essential for secure coding to prevent type confusion vulnerabilities and buffer overflows.",
        codeExample: `int age = 25;\nfloat salary = 50000.50;\nchar initial = 'H';\nprintf("%d, %.2f, %c\\n", age, salary, initial);`,
      },
      {
        title: "Functions and Modular Programming",
        content:
          "Functions allow you to break code into reusable modules. This improves code clarity, security auditing, and maintenance. Each function should have a single responsibility and clear purpose.",
        codeExample: `int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int result = add(5, 3);\n    printf("Sum: %d\\n", result);\n    return 0;\n}`,
      },
      {
        title: "Arrays and Strings",
        content:
          "Arrays store multiple values of the same type. Strings in C are arrays of characters terminated with a null character. Improper array handling is a common source of security vulnerabilities.",
        codeExample: `char name[50];\nprintf("Enter name: ");\nfgets(name, sizeof(name), stdin);\nprintf("Hello, %s\\n", name);`,
      },
    ],
    Intermediate: [
      {
        title: "Memory Management and Pointers",
        content:
          "Pointers store memory addresses and are fundamental to C programming. Dynamic memory allocation with malloc() and free() gives flexibility but requires careful management. Memory leaks and use-after-free are critical security vulnerabilities.",
        codeExample: `#include <stdlib.h>\nchar *buffer = (char *)malloc(100);\nif (buffer != NULL) {\n    strcpy(buffer, \"secure data\");\n    free(buffer);\n    buffer = NULL;\n}`,
      },
      {
        title: "Buffer Overflow Prevention",
        content:
          "Buffer overflows occur when data exceeds buffer capacity, overwriting adjacent memory. This is a critical vulnerability in C. Use safe functions like strncpy() instead of strcpy() and validate input sizes.",
        codeExample: `// UNSAFE\nchar buffer[50];\nstrcpy(buffer, user_input); // Dangerous!\n\n// SAFE\nchar buffer[50];\nstrncpy(buffer, user_input, sizeof(buffer)-1);\nbuffer[sizeof(buffer)-1] = '\\0';`,
      },
      {
        title: "File I/O and Security",
        content:
          "File operations require careful handling to prevent information disclosure and unauthorized access. Always validate file paths, check file permissions, and handle errors appropriately.",
        codeExample: `FILE *file = fopen(filename, \"r\");\nif (file == NULL) {\n    perror(\"Error opening file\");\n    return -1;\n}\n// Process file\nfclose(file);`,
      },
      {
        title: "Structures and Complex Data",
        content:
          "Structures group related data together. They're useful for organizing code but can introduce vulnerabilities if not properly managed. Be careful with struct member alignment and padding.",
        codeExample: `struct User {\n    char username[32];\n    char password[32];\n    int user_id;\n};\n\nstruct User user;\nstrcpy(user.username, \"admin\");`,
      },
    ],
    Advanced: [
      {
        title: "Low-Level Security Vulnerabilities",
        content:
          "Advanced C programming reveals low-level vulnerabilities: buffer overflows, integer overflows, format string attacks, and use-after-free bugs. Understanding these is essential for both attacking and defending systems.",
        codeExample: `// Format String Vulnerability\nchar user_input[100];\ngets(user_input);\nprintf(user_input); // DON'T DO THIS!\n\n// Safe alternative\nprintf(\"%s\\n\", user_input);`,
      },
      {
        title: "Advanced Pointer Manipulation",
        content:
          "Pointer arithmetic and function pointers enable powerful programming but also risky exploits. Understand pointer casting, function pointers, and their security implications.",
        codeExample: `int (*func_ptr)(int, int) = &add;\nint result = (*func_ptr)(5, 3);\n\n// Pointer arithmetic\nchar arr[10];\nchar *ptr = arr;\nptr += 5; // Points to 6th element`,
      },
      {
        title: "System Calls and Process Security",
        content:
          "System calls interact with the operating system kernel. They're critical for creating secure programs. Understand concepts like privilege levels, system call interception, and syscall filtering.",
        codeExample: `#include <unistd.h>\n#include <sys/types.h>\npid_t pid = fork();\nif (pid == 0) {\n    // Child process\n    execve(\"/bin/sh\", NULL, NULL);\n} else {\n    // Parent process\n    wait(NULL);\n}`,
      },
      {
        title: "Secure Coding Practices",
        content:
          "Write secure C code by validating all inputs, using bounds checking, avoiding dangerous functions, implementing error handling, and following OWASP guidelines. Security should be part of your design from the start.",
        codeExample: `// Secure input validation\nint validate_input(const char *input, size_t max_len) {\n    if (input == NULL) return -1;\n    if (strlen(input) >= max_len) return -1;\n    return 0;\n}`,
      },
    ],
  },
  Python: {
    Beginner: [
      {
        title: "Introduction to Python",
        content:
          "Python is a versatile language widely used in cybersecurity for scripting, penetration testing, and security automation. Its simplicity and readability make it ideal for learning programming concepts while focusing on security.",
        codeExample: `print(\"Welcome to Cybersecurity!\")\nname = input(\"Enter your name: \")\nprint(f\"Hello, {name}!\")`,
      },
      {
        title: "Variables and Data Types",
        content:
          "Python supports dynamic typing with strings, integers, floats, and booleans. Understanding data types helps prevent type-related vulnerabilities and improves code reliability.",
        codeExample: `name = \"Alice\"\nage = 25\nsalary = 50000.50\nis_admin = True\nprint(f\"{name}, {age}, {salary}, {is_admin}\")`,
      },
      {
        title: "Functions and Modules",
        content:
          "Functions organize code into reusable blocks. Modules allow you to import pre-built functionality. Python's standard library contains many security-related modules for cryptography and system interactions.",
        codeExample: `def greet(name):\n    return f\"Hello, {name}!\"\n\nresult = greet(\"Security\")\nprint(result)`,
      },
      {
        title: "Lists, Tuples, and Dictionaries",
        content:
          "Python's data structures are powerful tools for managing collections. Lists are mutable, tuples immutable, and dictionaries store key-value pairs. Understanding these is crucial for data handling in security applications.",
        codeExample: `users = [\"alice\", \"bob\", \"charlie\"]\nconfig = {\"host\": \"localhost\", \"port\": 8080}\nfor user in users:\n    print(user)`,
      },
    ],
    Intermediate: [
      {
        title: "File Operations and Security",
        content:
          "Python provides intuitive file handling. Security considerations include path traversal attacks, information disclosure, and proper permission management. Always validate file paths and handle errors.",
        codeExample: `import os\nwith open(\"data.txt\", \"r\") as f:\n    content = f.read()\nprint(content)\nos.chmod(\"data.txt\", 0o600)  # Restrict permissions`,
      },
      {
        title: "Exception Handling",
        content:
          "Proper error handling prevents information leakage and improves reliability. Use try-except blocks to catch specific exceptions and handle them securely without exposing sensitive details.",
        codeExample: `try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")\nfinally:\n    print(\"Cleanup code\")`,
      },
      {
        title: "Working with Strings and Encoding",
        content:
          "String manipulation is common in security tools. Understand encoding/decoding, regular expressions, and string validation. Be careful with user input to prevent injection attacks.",
        codeExample: `text = \"Hello\\nWorld\"\nprint(text.split())\n\nimport re\npattern = r\"^[a-zA-Z0-9]+$\"\nif re.match(pattern, user_input):\n    print(\"Valid input\")`,
      },
      {
        title: "Cryptographic Basics",
        content:
          "Python's cryptography libraries enable secure communication. Learn about hashing, encryption, and digital signatures. Always use established libraries rather than writing your own crypto.",
        codeExample: `import hashlib\npassword = \"secret123\"\nhash_obj = hashlib.sha256(password.encode())\nprint(hash_obj.hexdigest())`,
      },
    ],
    Advanced: [
      {
        title: "Network Security and Sockets",
        content:
          "Python's socket module enables network programming. Build network security tools like port scanners, packet sniffers, and network analyzers. Understand TCP/IP protocols and socket programming.",
        codeExample: `import socket\nsock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nsock.connect((\"example.com\", 80))\nsock.send(b\"GET / HTTP/1.1\\r\\n\\r\\n\")\nresponse = sock.recv(1024)\nprint(response.decode())\nsock.close()`,
      },
      {
        title: "Advanced Cryptography",
        content:
          "Use Python's cryptography library for RSA encryption, key derivation, and secure random number generation. Understand asymmetric vs symmetric encryption and their security implications.",
        codeExample: `from cryptography.fernet import Fernet\nkey = Fernet.generate_key()\ncipher = Fernet(key)\nencrypted = cipher.encrypt(b\"sensitive data\")\ndecrypted = cipher.decrypt(encrypted)\nprint(decrypted)`,
      },
      {
        title: "Malware Analysis and Reverse Engineering",
        content:
          "Python tools automate malware analysis. Learn to parse files, analyze behavior, identify suspicious patterns, and integrate with analysis platforms. Use libraries like pefile and capstone.",
        codeExample: `import os\nimport hashlib\n\ndef analyze_file(filepath):\n    with open(filepath, \"rb\") as f:\n        content = f.read()\n    md5 = hashlib.md5(content).hexdigest()\n    sha256 = hashlib.sha256(content).hexdigest()\n    return {\"md5\": md5, \"sha256\": sha256}`,
      },
      {
        title: "Web Security and API Testing",
        content:
          "Use Python with requests and BeautifulSoup for web scraping and API testing. Understand web vulnerabilities like SQL injection, XSS, and CSRF. Automate security testing and payload generation.",
        codeExample: `import requests\nfrom bs4 import BeautifulSoup\n\nresponse = requests.get(\"https://example.com\")\nsoup = BeautifulSoup(response.content, \"html.parser\")\nfor link in soup.find_all(\"a\"):\n    print(link.get(\"href\"))`,
      },
      {
        title: "Secure Coding Practices",
        content:
          "Write secure Python by validating inputs, using security libraries properly, following OWASP guidelines, and implementing proper error handling. Security is a mindset, not an afterthought.",
        codeExample: `import re\n\ndef validate_email(email):\n    pattern = r\"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$\"\n    if re.match(pattern, email):\n        return True\n    return False`,
      },
    ],
  },
}

export function WrittenLectures({ courseTitle, level, language, onClose }: WrittenLecturesProps) {
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]))

  const lectureLanguage = language === "C" ? "C" : "Python"
  const sections = lectureContent[lectureLanguage]?.[level] || []

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedSections(newExpanded)
  }

  return (
    <Card className="bg-card border-border w-full max-h-[90vh] overflow-y-auto">
      <CardHeader className="sticky top-0 bg-card border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-primary mt-1" />
            <div>
              <CardTitle className="text-foreground">{courseTitle} - Lectures</CardTitle>
              <CardDescription className="text-foreground/60 mt-1">
                {level} Level • {lectureLanguage}
              </CardDescription>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="text-foreground/60 hover:text-foreground transition-colors text-xl">
              ✕
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-3">
        {sections.map((section, index) => (
          <div key={index} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(index)}
              className="w-full flex items-center justify-between p-4 hover:bg-background/50 transition-colors"
            >
              <h3 className="font-semibold text-foreground text-left">{section.title}</h3>
              {expandedSections.has(index) ? (
                <ChevronUp className="w-5 h-5 text-primary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-primary" />
              )}
            </button>

            {expandedSections.has(index) && (
              <div className="border-t border-border p-4 bg-background/30 space-y-4">
                <p className="text-foreground/80 text-sm leading-relaxed">{section.content}</p>

                {section.codeExample && (
                  <div>
                    <Badge className="mb-2 bg-primary/20 text-primary border-primary/30">Code Example</Badge>
                    <div className="bg-background border border-border rounded-lg p-3 overflow-x-auto">
                      <pre className="text-xs text-foreground/70 font-mono whitespace-pre-wrap break-words">
                        {section.codeExample}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
          <h4 className="font-semibold text-foreground mb-2">💡 Learning Tip</h4>
          <p className="text-sm text-foreground/80">
            Use Zarvis to ask questions about these concepts. The AI assistant can provide additional explanations and
            help you understand difficult topics!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
