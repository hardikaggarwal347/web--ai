"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DocsSidebar } from "@/components/docs-sidebar"
import { CDocumentation } from "@/components/c-documentation"
import { PythonDocumentation } from "@/components/python-documentation"

export default function DocsPage() {
  const [selectedLang, setSelectedLang] = useState("c")
  const [user] = useState(null)

  return (
    <main className="min-h-screen bg-background">
      <Header user={user} onSignUpClick={() => {}} onLoginClick={() => {}} onLogout={() => {}} />
      <div className="flex gap-6 px-4 md:px-8 py-8 max-w-7xl mx-auto">
        <DocsSidebar selectedLang={selectedLang} setSelectedLang={setSelectedLang} />
        <div className="flex-1">{selectedLang === "c" ? <CDocumentation /> : <PythonDocumentation />}</div>
      </div>
      <Footer />
    </main>
  )
}
