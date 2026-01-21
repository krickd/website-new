"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  const scrollToCalendar = () => {
    const calendarSection = document.getElementById("book-calendar")
    if (calendarSection) {
      calendarSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#1f1f1f] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold hover:opacity-80 transition-opacity">
              <span className="text-white">Leads</span>
              <span className="text-[#E8FF00]">Local</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("results")}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm font-medium"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("how-it-works-section")}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm font-medium"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("case-studies")}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm font-medium"
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection("why-choose-us-section")}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-sm font-medium"
            >
              Why Us
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="https://app.leadslocal.io" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                className="hidden sm:inline-flex bg-transparent border-[#333] text-zinc-300 hover:bg-[#1f1f1f] hover:text-white"
              >
                Login
              </Button>
            </Link>
            <Button
              onClick={scrollToCalendar}
              className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-6 py-2.5 rounded-full font-bold text-sm shadow-[0_0_20px_rgba(232,255,0,0.3)] hover:shadow-[0_0_30px_rgba(232,255,0,0.5)] transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Book Free Audit
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
