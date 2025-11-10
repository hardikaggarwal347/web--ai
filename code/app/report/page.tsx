"use client"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { useState } from "react"

export default function ReportPage() {
  const [user] = useState(null)

  return (
    <main className="min-h-screen bg-background">
      <Header user={user} onSignUpClick={() => {}} onLoginClick={() => {}} onLogout={() => {}} />

      <div className="max-w-4xl mx-auto px-4 py-8 font-serif">
        {/* Title Page */}
        <div className="border-2 border-primary p-12 mb-12 text-center bg-secondary/10">
          <h1 className="text-4xl font-bold text-primary mb-8">CYBERSECURITY LEARNING WEBSITE</h1>
          <p className="text-xl mb-4">C and Python Programming Courses</p>
          <p className="text-lg mb-8">A Web-Based Educational Platform for Learning Cybersecurity Concepts</p>

          <div className="mt-12 space-y-4 text-left inline-block">
            <p>
              <strong>SUBMITTED BY:</strong>
            </p>
            <p>NAME: HARDIK AGGARWAL</p>
            <p>UID: 25BAI10001</p>
            <p>SECTION/GROUP: 220/A</p>
            <p className="mt-8">SUBMITTED TO: TANISH PARMAR</p>
            <p>DATE: NOVEMBER 10, 2025</p>
          </div>
        </div>

        {/* Certificate */}
        <div className="border-2 border-primary p-12 mb-12 text-center">
          <h2 className="text-2xl font-bold mb-8">Certificate</h2>
          <p className="mb-4 leading-relaxed">
            This is to certify that <strong>Hardik Aggarwal</strong>, bearing <strong>UID: 25BAI10001</strong>, a
            student of <strong>Chandigarh University</strong>, has successfully completed the
            <strong> CYBERSECURITY LEARNING WEBSITE</strong> project as part of the coursework requirements for the
            first semester.
          </p>
          <p className="mb-4 leading-relaxed">
            This project has been carried out under the guidance of <strong>MR. TANISH PARMAR SIR</strong>
            and is a genuine work done by the student.
          </p>
          <p className="mb-8 leading-relaxed">
            The project demonstrates the implementation of web development, database management, AI integration, and
            interactive learning features to develop a comprehensive cybersecurity learning platform capable of
            providing courses, problems, lectures, and AI-powered assistance to users.
          </p>

          <div className="flex justify-between mt-16 px-12">
            <div>
              <p className="mb-12">_____________________</p>
              <p>Signature of the Student</p>
            </div>
            <div>
              <p className="mb-12">_____________________</p>
              <p>Signature of the Guide/Teacher</p>
            </div>
          </div>

          <p className="mt-8 text-sm">Department of Computer Science and Engineering</p>
          <p className="text-sm">Chandigarh University</p>
        </div>

        {/* GitHub Link */}
        <div className="border-t-2 border-primary pt-8 mb-12">
          <h2 className="text-2xl font-bold mb-4">15. Project Links</h2>
          <p className="mb-2">
            <strong>GitHub Repository:</strong> Available upon request
          </p>
          <p className="mb-2">
            <strong>Live Demo:</strong> Deployed on Vercel
          </p>
          <p>
            <strong>Developer:</strong> Hardik Aggarwal (UID: 25BAI10001)
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
