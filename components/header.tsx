"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
            <span className="text-primary-foreground font-bold text-lg">DW</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            DataWarehouse
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/features" className="text-foreground hover:text-primary transition-colors font-medium">
            Features
          </Link>
          <Link href="/architecture" className="text-foreground hover:text-primary transition-colors font-medium">
            Architecture
          </Link>
          <Link href="/tech-stack" className="text-foreground hover:text-primary transition-colors font-medium">
            Tech Stack
          </Link>
          <Link href="/queries" className="text-foreground hover:text-primary transition-colors font-medium">
            Queries
          </Link>
          <Link
            href="/get-started"
            className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-semibold"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden shadow-lg">
            <div className="flex flex-col gap-4 p-4">
              <Link href="/features" className="text-foreground hover:text-primary font-medium">
                Features
              </Link>
              <Link href="/architecture" className="text-foreground hover:text-primary font-medium">
                Architecture
              </Link>
              <Link href="/tech-stack" className="text-foreground hover:text-primary font-medium">
                Tech Stack
              </Link>
              <Link href="/queries" className="text-foreground hover:text-primary font-medium">
                Queries
              </Link>
              <Link
                href="/get-started"
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg w-full text-center font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
