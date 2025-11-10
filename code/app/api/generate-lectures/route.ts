import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { courseTitle, level, language } = await req.json()

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `Generate a comprehensive lecture outline for a ${level} level ${language} course on: ${courseTitle}. 
      
      Focus on cybersecurity applications. Include:
      1. Key Concepts (3-4 main concepts)
      2. Learning Objectives (3-4 objectives)
      3. Code Examples (2-3 practical examples)
      4. Security Best Practices (2-3 practices)
      5. Common Pitfalls to Avoid (2-3 pitfalls)
      
      Format the response as clear, structured text with proper formatting.`,
      maxOutputTokens: 2000,
    })

    if (!text) {
      return Response.json({ error: "No lecture content generated" }, { status: 500 })
    }

    return Response.json({ lecture: text })
  } catch (error) {
    console.error("[v0] Lecture generation error:", error)
    return Response.json({ error: "Failed to generate lecture. Please try again." }, { status: 500 })
  }
}
