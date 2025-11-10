"use client"

export function PythonDocumentation() {
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Python Programming Documentation</h1>
        <p className="text-foreground/70">Master Python with detailed notes and cybersecurity applications</p>
      </div>

      {/* Python Basics */}
      <section id="basics" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Python Basics</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Introduction to Python</h3>
          <p>
            Python is an interpreted, high-level language known for simplicity and readability. It's extensively used in
            cybersecurity for scripting, automation, and data analysis.
          </p>

          <h3 className="text-lg font-semibold mt-4">Key Concepts:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Dynamic Typing:</strong> Variables can change types during runtime
            </li>
            <li>
              <strong>Indentation:</strong> Code blocks defined by indentation levels
            </li>
            <li>
              <strong>Data Types:</strong> int, str, float, list, dict, tuple, set
            </li>
            <li>
              <strong>Control Flow:</strong> if-elif-else, for, while loops
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`name = "Alice"
age = 25
print(f"Hello, {name}! You are {age} years old.")`}
          </pre>
        </div>
      </section>

      {/* Data Structures */}
      <section id="datastructures" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Data Structures</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Lists, Tuples, and Dictionaries</h3>
          <p>Python provides flexible data structures for organizing and managing data efficiently.</p>

          <h3 className="text-lg font-semibold mt-4">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`# Lists (mutable)
users = ["Alice", "Bob", "Charlie"]
users.append("David")

# Tuples (immutable)
credentials = ("user", "password123")

# Dictionaries (key-value pairs)
user_data = {
    "name": "Alice",
    "role": "admin",
    "active": True
}`}
          </pre>
        </div>
      </section>

      {/* Functions */}
      <section id="functions" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Functions & Modules</h2>
        <div className="space-y-3 text-foreground/90">
          <p>
            Functions enable code reusability and organization. Python's modular approach is perfect for building
            scalable security tools.
          </p>

          <h3 className="text-lg font-semibold">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`def validate_password(password):
    """Validate password strength"""
    if len(password) < 8:
        return False
    if not any(char.isupper() for char in password):
        return False
    return True

# Using the function
is_valid = validate_password("SecurePass123")
print(f"Password valid: {is_valid}")`}
          </pre>

          <h3 className="text-lg font-semibold mt-4">Best Practices:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Use meaningful function names (verb + noun)</li>
            <li>Add docstrings to functions</li>
            <li>Validate all input parameters</li>
            <li>Use type hints for clarity</li>
          </ul>
        </div>
      </section>

      {/* Object-Oriented Programming */}
      <section id="oops" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Object-Oriented Programming</h2>
        <div className="space-y-3 text-foreground/90">
          <p>OOP allows creating classes and objects for better code organization and security architecture.</p>

          <h3 className="text-lg font-semibold">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`class User:
    def __init__(self, username, email):
        self.username = username
        self.email = email
    
    def is_valid_email(self):
        return "@" in self.email

user = User("alice", "alice@example.com")
print(user.is_valid_email())  # True`}
          </pre>

          <h3 className="text-lg font-semibold mt-4">Key Concepts:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Encapsulation:</strong> Hide internal implementation details
            </li>
            <li>
              <strong>Inheritance:</strong> Reuse functionality from parent classes
            </li>
            <li>
              <strong>Polymorphism:</strong> Objects of different classes responding to same methods
            </li>
          </ul>
        </div>
      </section>

      {/* File Handling */}
      <section id="filehandling" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">File Handling & I/O</h2>
        <div className="space-y-3 text-foreground/90">
          <p>Python provides simple yet powerful file operations for reading, writing, and manipulating files.</p>

          <h3 className="text-lg font-semibold">Safe File Handling:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`# Using context manager (auto-closes file)
with open('data.txt', 'r') as file:
    content = file.read()
    lines = content.split('\\n')

# Writing to file safely
with open('output.txt', 'w') as file:
    file.write("Secure data here")`}
          </pre>

          <div className="bg-destructive/10 border border-destructive/20 p-4 rounded mt-4">
            <h4 className="font-semibold text-foreground mb-2">⚠️ Security Alert: Path Traversal</h4>
            <p>
              Always validate file paths to prevent directory traversal attacks. Use os.path.normpath() and check if the
              path is within allowed directories.
            </p>
          </div>
        </div>
      </section>

      {/* Libraries & Frameworks */}
      <section id="libraries" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Libraries & Frameworks for Security</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Popular Security Libraries:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>cryptography:</strong> Encryption and decryption operations
            </li>
            <li>
              <strong>requests:</strong> HTTP library for secure API calls
            </li>
            <li>
              <strong>flask/django:</strong> Web frameworks for secure applications
            </li>
            <li>
              <strong>scapy:</strong> Network packet manipulation
            </li>
            <li>
              <strong>paramiko:</strong> SSH protocol implementation
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Example - Encryption:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`from cryptography.fernet import Fernet

# Generate key and create cipher
key = Fernet.generate_key()
cipher = Fernet(key)

# Encrypt data
message = b"Sensitive data"
encrypted = cipher.encrypt(message)

# Decrypt data
decrypted = cipher.decrypt(encrypted)`}
          </pre>
        </div>
      </section>

      {/* Python Security */}
      <section id="cybersecurity" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Python Security Practices</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Common Vulnerabilities:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>SQL Injection:</strong> Untrusted input in database queries
            </li>
            <li>
              <strong>Code Injection:</strong> Using eval() with untrusted code
            </li>
            <li>
              <strong>Path Traversal:</strong> Accessing files outside intended directory
            </li>
            <li>
              <strong>Insecure Deserialization:</strong> Using pickle with untrusted data
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Security Best Practices:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Use parameterized queries for databases</li>
            <li>Never use eval() or exec() with untrusted input</li>
            <li>Validate and sanitize all user inputs</li>
            <li>Use environment variables for sensitive data</li>
            <li>Implement proper error handling without exposing details</li>
            <li>Keep dependencies updated regularly</li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Input Validation Example:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`import re

def validate_input(user_input, pattern):
    """Validate input against a regex pattern"""
    if not isinstance(user_input, str):
        raise TypeError("Input must be a string")
    if not re.match(pattern, user_input):
        raise ValueError("Input does not match required pattern")
    return True

# Usage
try:
    validate_input("alice@example.com", r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")
except ValueError as e:
    print(f"Validation failed: {e}")`}
          </pre>
        </div>
      </section>
    </div>
  )
}
