import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-foreground mb-4">CyberLearn</h3>
            <p className="text-foreground/60 text-sm">Master cybersecurity with C and Python.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Courses</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#" className="hover:text-primary transition">
                  C Fundamentals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Python Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Advanced Topics
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#" className="hover:text-primary transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Community
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#" className="hover:text-primary transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/60">© 2025 CyberLearn. All rights reserved.</p>
          <p className="text-sm text-foreground/60">Developed by Hardik Aggarwal</p>
          <div className="flex items-center gap-2 text-sm text-foreground/60">
            Made with <Heart size={16} className="text-primary" /> for future security experts
          </div>
        </div>
      </div>
    </footer>
  )
}
