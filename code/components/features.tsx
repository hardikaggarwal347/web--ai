import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, BookOpen, Users2, Zap, Award, Briefcase } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Hands-On Projects",
    description:
      "Build real-world security tools and applications. Practice in isolated labs designed for safe experimentation.",
  },
  {
    icon: BookOpen,
    title: "Expert Instructors",
    description: "Learn from cybersecurity professionals with 10+ years of industry experience.",
  },
  {
    icon: Users2,
    title: "Community Support",
    description: "Join a vibrant community of 5,000+ security enthusiasts and professionals.",
  },
  {
    icon: Zap,
    title: "Interactive Labs",
    description: "Access to live coding environments pre-configured with all necessary tools.",
  },
  {
    icon: Award,
    title: "Certifications",
    description: "Earn recognized certifications upon course completion to boost your career.",
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Resume reviews, interview prep, and job placement assistance included.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 px-4 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Why Choose CyberLearn?</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Everything you need to master cybersecurity and launch your career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="bg-background border-border hover:border-primary/50 transition-all">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <CardTitle className="text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/60">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
