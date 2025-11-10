"use client"

export function CDocumentation() {
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">C Programming Documentation</h1>
        <p className="text-foreground/70">Master C programming with detailed notes and cybersecurity best practices</p>
      </div>

      {/* C Basics */}
      <section id="basics" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">C Basics</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Introduction to C</h3>
          <p>
            C is a procedural programming language created by Dennis Ritchie. It is one of the most widely used
            programming languages and serves as the foundation for understanding computer memory and system programming.
          </p>

          <h3 className="text-lg font-semibold mt-4">Key Concepts:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Variables:</strong> Named storage locations with types (int, char, float, double)
            </li>
            <li>
              <strong>Data Types:</strong> Primitive types and derived types like arrays and pointers
            </li>
            <li>
              <strong>Operators:</strong> Arithmetic, relational, logical, and bitwise operators
            </li>
            <li>
              <strong>Control Flow:</strong> if-else, switch, loops (for, while, do-while)
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`#include <stdio.h>

int main() {
    int age = 25;
    printf("Hello, I am %d years old\\n", age);
    return 0;
}`}
          </pre>
        </div>
      </section>

      {/* Pointers & Memory */}
      <section id="pointers" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Pointers & Memory Management</h2>
        <div className="space-y-3 text-foreground/90">
          <p>
            <strong>Pointers:</strong> Variables that store memory addresses. Understanding pointers is crucial for
            cybersecurity as many vulnerabilities involve memory access.
          </p>

          <h3 className="text-lg font-semibold">Pointer Basics:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>&amp; (Address-of):</strong> Returns the memory address of a variable
            </li>
            <li>
              <strong>* (Dereference):</strong> Accesses the value at a memory address
            </li>
            <li>
              <strong>Pointer Arithmetic:</strong> Moving through memory locations
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`int x = 10;
int *ptr = &x;  // ptr points to x
printf("Value: %d\\n", *ptr);  // Output: 10
printf("Address: %p\\n", (void*)ptr);`}
          </pre>

          <div className="bg-destructive/10 border border-destructive/20 p-4 rounded mt-4">
            <h4 className="font-semibold text-foreground mb-2">⚠️ Security Alert: Buffer Overflow</h4>
            <p>
              Buffer overflows occur when data is written beyond allocated memory boundaries. Always validate input
              length and use safe functions like strncpy() instead of strcpy().
            </p>
          </div>
        </div>
      </section>

      {/* Functions */}
      <section id="functions" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Functions & Modular Code</h2>
        <div className="space-y-3 text-foreground/90">
          <p>
            Functions allow code reusability and modularity. Proper function design improves security and
            maintainability.
          </p>

          <h3 className="text-lg font-semibold">Function Structure:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`return_type function_name(parameters) {
    // function body
    return value;
}`}
          </pre>

          <h3 className="text-lg font-semibold mt-4">Best Practices:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Use meaningful function names</li>
            <li>Validate all input parameters</li>
            <li>Check return values for errors</li>
            <li>Use const for parameters that shouldn't change</li>
          </ul>
        </div>
      </section>

      {/* Arrays & Strings */}
      <section id="arrays" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Arrays & Strings</h2>
        <div className="space-y-3 text-foreground/90">
          <p>
            Arrays are collections of elements of the same type. Strings in C are character arrays terminated with null
            character ('\\0').
          </p>

          <h3 className="text-lg font-semibold">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`char str[50] = "Hello";  // String array
int arr[5] = {1, 2, 3, 4, 5};  // Integer array

// Safe string operations
char dest[50];
strncpy(dest, str, sizeof(dest) - 1);
dest[sizeof(dest) - 1] = '\\0';`}
          </pre>

          <div className="bg-destructive/10 border border-destructive/20 p-4 rounded mt-4">
            <h4 className="font-semibold text-foreground mb-2">⚠️ Security Alert: String Vulnerabilities</h4>
            <p>
              Always use size-limited functions like strncpy(), fgets(), and snprintf(). Use strlen() to verify string
              lengths before operations.
            </p>
          </div>
        </div>
      </section>

      {/* Structures */}
      <section id="structures" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Structures & Unions</h2>
        <div className="space-y-3 text-foreground/90">
          <p>Structures allow grouping of different data types. Unions allocate shared memory for all members.</p>

          <h3 className="text-lg font-semibold">Example Code:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`struct User {
    char name[50];
    int age;
    char email[100];
};

struct User user1;
strcpy(user1.name, "John");
user1.age = 30;`}
          </pre>
        </div>
      </section>

      {/* File Handling */}
      <section id="filehandling" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">File Handling</h2>
        <div className="space-y-3 text-foreground/90">
          <p>File operations in C are performed using FILE pointers and standard functions.</p>

          <h3 className="text-lg font-semibold">File Operations:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>fopen():</strong> Opens a file and returns a FILE pointer
            </li>
            <li>
              <strong>fprintf():</strong> Writes formatted data to a file
            </li>
            <li>
              <strong>fscanf():</strong> Reads formatted data from a file
            </li>
            <li>
              <strong>fclose():</strong> Closes an open file
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Safe File Handling:</h3>
          <pre className="bg-background p-4 rounded text-sm overflow-x-auto border border-border">
            {`FILE *file = fopen("data.txt", "r");
if (file == NULL) {
    perror("Error opening file");
    return;
}
// ... file operations ...
fclose(file);`}
          </pre>
        </div>
      </section>

      {/* C Security */}
      <section id="cybersecurity" className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-foreground">C Security Practices</h2>
        <div className="space-y-3 text-foreground/90">
          <h3 className="text-lg font-semibold">Common Vulnerabilities:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Buffer Overflow:</strong> Writing beyond allocated memory
            </li>
            <li>
              <strong>Format String Attacks:</strong> Misuse of printf with untrusted input
            </li>
            <li>
              <strong>Integer Overflow:</strong> Arithmetic operations exceeding type limits
            </li>
            <li>
              <strong>Memory Leaks:</strong> Unreleased dynamically allocated memory
            </li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Security Best Practices:</h3>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Always validate and sanitize input</li>
            <li>Use size-limited string functions</li>
            <li>Enable compiler security flags (-Wall, -Wextra)</li>
            <li>Use static analysis tools (valgrind, cppcheck)</li>
            <li>Keep bounds checking for arrays and pointers</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
