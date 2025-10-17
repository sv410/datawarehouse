import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                <span className="text-primary-foreground font-bold text-sm">DW</span>
              </div>
              <span className="font-bold text-foreground">DataWarehouse</span>
            </Link>
            <p className="text-sm text-muted-foreground font-medium">Enterprise-grade cloud data infrastructure</p>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/features" className="hover:text-primary transition-colors font-medium">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="hover:text-primary transition-colors font-medium">
                  Architecture
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary transition-colors font-medium">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/documentation" className="hover:text-primary transition-colors font-medium">
                  Documentation
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors font-medium"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/support" className="hover:text-primary transition-colors font-medium">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Github size={20} className="text-foreground" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Linkedin size={20} className="text-foreground" />
              </a>
              <a
                href="mailto:contact@datawarehouse.com"
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Mail size={20} className="text-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-medium">© 2025 DataWarehouse. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors font-medium">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors font-medium">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
