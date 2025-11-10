export const maxDuration = 30

const knowledgeBase = {
  c: {
    pointers: {
      explanation:
        "In C, a pointer is a variable that stores the memory address of another variable. Use & to get the address and * to dereference.",
      hints: [
        "Declare a pointer with: type *ptr;",
        "Get address with: &variable",
        "Access value with: *ptr",
        "Think about what address your variable occupies in memory",
      ],
      commonMistakes: ["Forgetting to dereference pointers (*ptr vs ptr)", "Not initializing pointers before use"],
    },
    memory: {
      explanation:
        "Always allocate memory with malloc() and free it with free() when done. Memory leaks occur when you allocate but don't free.",
      hints: [
        "Use: ptr = (type*)malloc(size);",
        "Always match malloc with free",
        "Use sizeof() to calculate correct size",
        "Check if malloc returned NULL",
      ],
      commonMistakes: ["Forgetting to free allocated memory", "Freeing same pointer twice"],
    },
    buffer: {
      explanation:
        "Buffer overflow happens when you write more data to a buffer than it can hold. Use bounds checking and safe functions like strncpy().",
      hints: [
        "Always know your buffer size",
        "Use strncpy() instead of strcpy()",
        "Validate input length before copying",
        "Check array bounds: if (index < MAX_SIZE)",
      ],
      commonMistakes: [
        "Using strcpy() without bounds checking",
        "Not accounting for null terminator in size calculation",
      ],
    },
    arrays: {
      explanation: "Arrays in C are fixed-size collections. Use bounds checking to prevent out-of-bounds access.",
      hints: [
        "Array index starts at 0",
        "Size must be known at compile time for static arrays",
        "Always check: if (i >= 0 && i < SIZE)",
        "Use #define for array sizes",
      ],
      commonMistakes: ["Accessing array out of bounds", "Confusing array size with last valid index"],
    },
    strings: {
      explanation:
        "Strings in C are arrays of characters ending with a null terminator ('\\0'). Always allocate enough space.",
      hints: [
        'String "hello" needs 6 chars (5 + null terminator)',
        "Use strlen() to get string length",
        "Allocate: char str[LENGTH + 1]",
        "Always include space for '\\0'",
      ],
      commonMistakes: ["Not accounting for null terminator", "Using gets() (unsafe function)"],
    },
    functions: {
      explanation:
        "Functions are reusable blocks of code. They take parameters, perform operations, and return results. Functions help organize code and prevent repetition.",
      hints: [
        "Declare function: return_type function_name(parameters);",
        "Define function before main() or use forward declaration",
        "Pass values by value (copy) or by reference (pointer)",
        "Return values using the return statement",
      ],
      commonMistakes: ["Not declaring function before using it", "Wrong return type", "Forgetting parameters"],
    },
    loops: {
      explanation:
        "Loops repeat code blocks. for loops repeat a fixed number of times, while loops repeat until condition is false, do-while loops run at least once.",
      hints: [
        "for loop: for(init; condition; increment)",
        "while loop: while(condition) { code }",
        "Use break to exit loop early",
        "Use continue to skip to next iteration",
      ],
      commonMistakes: [
        "Infinite loops (condition never becomes false)",
        "Off-by-one errors",
        "Modifying loop variable inside loop",
      ],
    },
    structures: {
      explanation:
        "Structures group related variables of different types together. They help organize data and create custom data types.",
      hints: [
        "Define: struct Name { type var; };",
        "Create instance: struct Name obj;",
        "Access members: obj.member or ptr->member",
        "Use typedef to simplify struct usage",
      ],
      commonMistakes: ["Forgetting semicolon after struct definition", "Confusing . and -> operators"],
    },
  },
  python: {
    lists: {
      explanation:
        "Lists are ordered, mutable collections in Python. Access elements with indices, modify with append/remove/pop.",
      hints: [
        "Access: my_list[0] gets first element",
        "Negative indexing: my_list[-1] gets last element",
        "Use append() to add elements",
        "Use len() to get list size",
      ],
      commonMistakes: ["Confusing index with value", "Index out of range error"],
    },
    dictionaries: {
      explanation: "Dictionaries store key-value pairs. They're mutable and useful for mapping relationships.",
      hints: [
        "Create: my_dict = {key: value}",
        "Access: my_dict[key]",
        "Add: my_dict[new_key] = value",
        "Check existence: if key in my_dict",
      ],
      commonMistakes: ["Accessing non-existent key (use .get())", "Forgetting quotes around string keys"],
    },
    crypto: {
      explanation: "Use 'cryptography' library for encryption: from cryptography.fernet import Fernet",
      hints: [
        "Always use industry-standard libraries, not custom encryption",
        "Store keys securely, never hardcode them",
        "Use secrets module for generating keys",
        "Never create your own encryption algorithm",
      ],
      commonMistakes: ["Hardcoding encryption keys", "Using weak encryption methods", "Not validating encrypted data"],
    },
    functions: {
      explanation:
        "Python functions are defined with def keyword. They can accept parameters and return values. Functions make code reusable.",
      hints: [
        "Define: def function_name(parameters):",
        "Use return to send back values",
        "Functions can have default parameters",
        "Use *args for variable number of arguments",
      ],
      commonMistakes: ["Forgetting colon after function definition", "Incorrect indentation"],
    },
    loops: {
      explanation:
        "Python has for loops (iterate over sequences) and while loops (repeat until condition is false). Both are useful for iteration.",
      hints: [
        "for loop: for i in range(10):",
        "while loop: while condition:",
        "Use break to exit early",
        "Use continue to skip iteration",
      ],
      commonMistakes: ["Off-by-one errors in range()", "Infinite loops", "Incorrect indentation"],
    },
    filehandling: {
      explanation:
        "File handling in Python allows reading, writing, and appending to files. Always use context managers (with statement) to ensure files are properly closed.",
      hints: [
        "Read: with open('file.txt', 'r') as f: content = f.read()",
        "Write: with open('file.txt', 'w') as f: f.write(data)",
        "Append: with open('file.txt', 'a') as f: f.write(data)",
        "Use 'with' to automatically close files",
      ],
      commonMistakes: ["Forgetting to close files", "Not checking if file exists", "Wrong file mode"],
    },
    errorhandling: {
      explanation: "Try-except blocks catch errors and prevent crashes. They handle exceptions gracefully.",
      hints: [
        "try: code that might error",
        "except SpecificError: handle error",
        "Use finally for cleanup code",
        "Catch specific errors, not all exceptions",
      ],
      commonMistakes: ["Catching too broad exceptions", "Not handling specific errors", "Silently ignoring errors"],
    },
  },
  cybersecurity: {
    vulnerability: {
      explanation: "Vulnerabilities are weaknesses in code that attackers can exploit.",
      hints: [
        "Always validate user input",
        "Use parameterized queries for databases",
        "Implement proper error handling",
        "Keep dependencies updated",
      ],
      commonMistakes: ["Trusting user input without validation", "Exposing error details to users"],
    },
    injection: {
      explanation:
        "SQL/Command injection happens when untrusted input is used in queries. Always use parameterized queries.",
      hints: [
        "Never concatenate user input into queries",
        "Use prepared statements: cursor.execute(query, params)",
        "Validate input types and length",
        "Use ORM frameworks when possible",
      ],
      commonMistakes: [
        "String concatenation in SQL queries",
        "Not escaping special characters",
        "Trusting client-side validation",
      ],
    },
    authentication: {
      explanation:
        "Authentication verifies who you are. Never store passwords in plain text. Use hashing (bcrypt, SHA-256) and salting.",
      hints: [
        "Always hash passwords before storing",
        "Use established libraries like bcrypt",
        "Use salting to prevent rainbow table attacks",
        "Compare hashes, never plain text passwords",
      ],
      commonMistakes: ["Storing plain text passwords", "Weak hashing algorithms", "Not using salt"],
    },
    datavalidation: {
      explanation:
        "Always validate user input. Check type, length, format, and range. Never trust client-side validation alone.",
      hints: [
        "Check input length: if len(input) < MAX_LENGTH",
        "Validate format: use regex for patterns",
        "Type check: isinstance(input, int)",
        "Range check: if input >= MIN and input <= MAX",
      ],
      commonMistakes: ["Trusting client-side validation", "Not checking input length", "Accepting unexpected formats"],
    },
    securecoding: {
      explanation:
        "Secure coding practices prevent vulnerabilities. Use input validation, parameterized queries, escape output, and keep dependencies updated.",
      hints: [
        "Validate all input (don't trust users)",
        "Use parameterized queries for databases",
        "Escape output to prevent XSS",
        "Keep libraries and frameworks updated",
      ],
      commonMistakes: ["Hardcoding sensitive data", "Using deprecated functions", "Not sanitizing user input"],
    },
  },
}

function findRelevantAnswer(userMessage: string, selectedProblem?: any): string {
  const messageLower = userMessage.toLowerCase()

  // Check for problem-specific hints first
  if (
    selectedProblem &&
    (messageLower.includes("hint") || messageLower.includes("help") || messageLower.includes("how"))
  ) {
    return generateProblemHint(selectedProblem, messageLower)
  }

  // Check for general C concepts
  if (messageLower.includes("pointer") || messageLower.includes("&") || messageLower.includes("*")) {
    return formatAnswer(knowledgeBase.c.pointers)
  }
  if (messageLower.includes("memory") || messageLower.includes("malloc") || messageLower.includes("free")) {
    return formatAnswer(knowledgeBase.c.memory)
  }
  if (messageLower.includes("buffer") || messageLower.includes("overflow")) {
    return formatAnswer(knowledgeBase.c.buffer)
  }
  if (messageLower.includes("array")) {
    return formatAnswer(knowledgeBase.c.arrays)
  }
  if (messageLower.includes("string")) {
    return formatAnswer(knowledgeBase.c.strings)
  }
  if (messageLower.includes("function")) {
    return formatAnswer(knowledgeBase.c.functions)
  }
  if (messageLower.includes("loop") || messageLower.includes("for") || messageLower.includes("while")) {
    return formatAnswer(knowledgeBase.c.loops)
  }
  if (messageLower.includes("struct")) {
    return formatAnswer(knowledgeBase.c.structures)
  }

  // Check for Python concepts
  if (messageLower.includes("list")) {
    return formatAnswer(knowledgeBase.python.lists)
  }
  if (messageLower.includes("dictionary") || messageLower.includes("dict")) {
    return formatAnswer(knowledgeBase.python.dictionaries)
  }
  if (messageLower.includes("crypto") || messageLower.includes("encrypt")) {
    return formatAnswer(knowledgeBase.python.crypto)
  }
  if (messageLower.includes("python function")) {
    return formatAnswer(knowledgeBase.python.functions)
  }
  if (messageLower.includes("file") || messageLower.includes("read") || messageLower.includes("write")) {
    return formatAnswer(knowledgeBase.python.filehandling)
  }
  if (messageLower.includes("error") || messageLower.includes("exception") || messageLower.includes("try")) {
    return formatAnswer(knowledgeBase.python.errorhandling)
  }

  // Check for security concepts
  if (messageLower.includes("vulnerability")) {
    return formatAnswer(knowledgeBase.cybersecurity.vulnerability)
  }
  if (messageLower.includes("injection") || messageLower.includes("sql")) {
    return formatAnswer(knowledgeBase.cybersecurity.injection)
  }
  if (messageLower.includes("authentication") || messageLower.includes("password")) {
    return formatAnswer(knowledgeBase.cybersecurity.authentication)
  }
  if (messageLower.includes("validation") || messageLower.includes("validate")) {
    return formatAnswer(knowledgeBase.cybersecurity.datavalidation)
  }
  if (messageLower.includes("secure") || messageLower.includes("security") || messageLower.includes("best practices")) {
    return formatAnswer(knowledgeBase.cybersecurity.securecoding)
  }

  // General greeting for unclear questions
  return `I'm Zarvis, your cybersecurity learning assistant! I can help you with:

**Programming Concepts:**
• C: pointers, memory, arrays, strings, functions, loops, structures
• Python: lists, dictionaries, functions, file handling, error handling, encryption

**Cybersecurity Topics:**
• Vulnerabilities & injection attacks
• Authentication & password security
• Data validation & input sanitization
• Secure coding practices

**Problem Help:**
• Hints and guidance for current problem
• Code explanations and debugging
• Step-by-step problem-solving approach

What would you like to learn about?`
}

function formatAnswer(concept: any): string {
  if (!concept.explanation) return ""

  let response = `**Explanation:**\n${concept.explanation}\n\n`

  if (concept.hints && concept.hints.length > 0) {
    response += `**Hints:**\n${concept.hints.map((h: string) => `• ${h}`).join("\n")}\n\n`
  }

  if (concept.commonMistakes && concept.commonMistakes.length > 0) {
    response += `**Common Mistakes to Avoid:**\n${concept.commonMistakes.map((m: string) => `• ${m}`).join("\n")}`
  }

  return response
}

function generateProblemHint(problem: any, userMessage: string): string {
  const problemTitle = problem.title.toLowerCase()

  if (problemTitle.includes("input/output")) {
    return "💡 **Hint:** For input/output, think about:\n• Using scanf() to read user input\n• Using printf() to display output\n• Remember to include stdio.h header\n\nTry to write the code yourself first!"
  }

  if (problemTitle.includes("password") || problemTitle.includes("validator")) {
    return "💡 **Hint:** For password validation:\n• Use strlen() to check length\n• Loop through characters to check for uppercase/numbers\n• Return true/false based on criteria\n\nWhat specific part is confusing?"
  }

  if (problemTitle.includes("memory") || problemTitle.includes("allocation")) {
    return "💡 **Hint:** For memory allocation:\n• Step 1: Use malloc() to allocate\n• Step 2: Check if malloc returned NULL\n• Step 3: Use the allocated memory\n• Step 4: Free with free()\n\nStart with malloc(). What size do you need?"
  }

  if (problemTitle.includes("buffer")) {
    return "💡 **Hint:** For buffer overflow prevention:\n• Know your buffer size\n• Use strncpy() instead of strcpy()\n• Validate input length: if (len < BUFFER_SIZE)\n• Always account for null terminator\n\nWhich part needs clarification?"
  }

  return "💡 **Hint:** Let me break down the problem:\n1. Understand what the problem asks\n2. Plan your approach\n3. Write pseudocode first\n4. Implement step-by-step\n5. Test with examples\n\nWhat's your first step going to be?"
}

export async function POST(req: Request) {
  try {
    const { messages, selectedProblem } = await req.json()
    const lastUserMessage = messages[messages.length - 1]?.content || ""

    const response = findRelevantAnswer(lastUserMessage, selectedProblem)

    return Response.json({
      content: response,
    })
  } catch (error) {
    console.error("[v0] Zarvis error:", error)
    return Response.json(
      {
        content:
          "I'm here to help! Ask me about specific concepts, request hints for the problem, or ask for explanation of any errors you encounter.",
      },
      { status: 200 },
    )
  }
}
