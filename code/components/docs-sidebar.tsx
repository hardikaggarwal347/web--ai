"use client"

export function DocsSidebar({
  selectedLang,
  setSelectedLang,
}: { selectedLang: string; setSelectedLang: (lang: string) => void }) {
  const topics = {
    c: [
      { id: "basics", title: "C Basics" },
      { id: "pointers", title: "Pointers & Memory" },
      { id: "functions", title: "Functions & Modular Code" },
      { id: "arrays", title: "Arrays & Strings" },
      { id: "structures", title: "Structures & Unions" },
      { id: "filehandling", title: "File Handling" },
      { id: "cybersecurity", title: "C Security Practices" },
    ],
    python: [
      { id: "basics", title: "Python Basics" },
      { id: "datastructures", title: "Data Structures" },
      { id: "functions", title: "Functions & Modules" },
      { id: "oops", title: "Object-Oriented Programming" },
      { id: "filehandling", title: "File Handling & I/O" },
      { id: "libraries", title: "Libraries & Frameworks" },
      { id: "cybersecurity", title: "Python Security Practices" },
    ],
  }

  return (
    <aside className="w-64 bg-card rounded-lg border border-border p-6 h-fit sticky top-24">
      <h2 className="text-xl font-bold text-foreground mb-4">Documentation</h2>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setSelectedLang("c")}
          className={`flex-1 px-3 py-2 rounded-lg font-semibold transition-colors ${
            selectedLang === "c"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-accent"
          }`}
        >
          C
        </button>
        <button
          onClick={() => setSelectedLang("python")}
          className={`flex-1 px-3 py-2 rounded-lg font-semibold transition-colors ${
            selectedLang === "python"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-accent"
          }`}
        >
          Python
        </button>
      </div>

      <nav className="space-y-2">
        {topics[selectedLang as keyof typeof topics].map((topic) => (
          <a
            key={topic.id}
            href={`#${topic.id}`}
            className="block px-3 py-2 rounded-lg text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {topic.title}
          </a>
        ))}
      </nav>
    </aside>
  )
}
