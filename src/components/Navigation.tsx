"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Menu, X, FileDown, Github, Linkedin } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="font-bold text-xl" aria-label="Matthew Dworkin — home">
          MD
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/mattdworkin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Matthew Dworkin on GitHub (opens in new tab)"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/matthew-dworkin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="Matthew Dworkin on LinkedIn (opens in new tab)"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" />
          </a>
          <Link
            href="/#resume"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <FileDown className="mr-2 h-4 w-4" aria-hidden="true" />
            Resume
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="absolute top-16 left-0 right-0 border-b bg-background p-4 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://github.com/mattdworkin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                  aria-label="Matthew Dworkin on GitHub (opens in new tab)"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com/in/matthew-dworkin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                  aria-label="Matthew Dworkin on LinkedIn (opens in new tab)"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <Link
                  href="/#resume"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FileDown className="mr-2 h-4 w-4" aria-hidden="true" />
                  Resume
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
