"use client"

import { useState, useEffect, useRef } from "react"
import { Check } from "lucide-react"

export function HeroSection() {
  const [leadsGenerated, setLeadsGenerated] = useState(47944)
  const [leadsThisYear, setLeadsThisYear] = useState(27981)
  const [isVisible, setIsVisible] = useState(false)
  const [typingText, setTypingText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const fullText = "Autopilot Lead Gen Engineered for Local Service Businesses."

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setIsVisible(true)

    if (!isInView) return

    const interval = setInterval(() => {
      setLeadsGenerated((prev) => prev + Math.floor(Math.random() * 2) + 1)
    }, 5000)

    const scheduleNextIncrement = () => {
      const randomDelay = Math.random() * 4000 + 2000
      const randomIncrement = Math.random() < 0.8 ? 1 : 2

      setTimeout(() => {
        if (isInView) {
          setLeadsThisYear((prev) => prev + randomIncrement)
          scheduleNextIncrement()
        }
      }, randomDelay)
    }

    scheduleNextIncrement()

    let i = 0
    const typingInterval = setInterval(() => {
      if (i < fullText.length && isInView) {
        setTypingText(fullText.slice(0, i + 1))
        i++
      } else if (i >= fullText.length) {
        clearInterval(typingInterval)
      }
    }, 50)

    const cursorInterval = setInterval(() => {
      if (isInView) {
        setShowCursor((prev) => !prev)
      }
    }, 600)

    return () => {
      clearInterval(interval)
      clearInterval(typingInterval)
      clearInterval(cursorInterval)
    }
  }, [isInView])

  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      ref={sectionRef}
      className="pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a] to-[#111111]"></div>
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">{typingText}</span>
            {showCursor && <span className="text-[#E8FF00] animate-pulse">|</span>}
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-zinc-400 max-w-3xl mx-auto mb-8 leading-relaxed">
            Build autopilot cold email and call center campaigns, deeply personalize outreach with AI, 
            and generate exclusive leads for your local service business—in a single system.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={scrollToCalendar}
              className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-10 py-5 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(232,255,0,0.3)] hover:shadow-[0_0_50px_rgba(232,255,0,0.5)] transform hover:-translate-y-1 transition-all duration-300"
            >
              Book Free Growth Audit
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#3B82F6]" />
              <span>No contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#3B82F6]" />
              <span>Exclusive territories</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#3B82F6]" />
              <span>Results in 2-3 weeks</span>
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: "$53.2M", label: "Client Revenue Generated" },
            { value: "8.2x", label: "Average ROI" },
            { value: leadsThisYear.toLocaleString(), label: "Leads This Year", highlight: true },
            { value: "247", label: "Active Clients" },
          ].map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-xl border transition-all duration-300 hover:border-[#333] ${
                stat.highlight 
                  ? "bg-[#111] border-[#E8FF00]/30" 
                  : "bg-[#111] border-[#1f1f1f]"
              }`}
            >
              <div className={`text-3xl sm:text-4xl font-bold mb-2 ${
                stat.highlight ? "text-[#E8FF00]" : "text-white"
              }`}>
                {stat.value}
              </div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
