"use client"

import { useState, useEffect, useRef } from "react"

export function IndustriesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const industriesRow1 = [
    "Home Services",
    "Roofing",
    "Hood Cleaning",
    "Water Damage Restoration",
    "Kitchen Exhaust Cleaning",
    "Pest Control",
    "Commercial Cleaning",
    "Carpet Cleaning",
    "Window Cleaning",
    "HVAC",
    "Insurance",
  ]

  const industriesRow2 = [
    "Debt Consolidation",
    "Accounting",
    "Marketing Agencies",
    "Mold Inspectors",
    "Fire & Smoke Restoration",
    "Plumbing",
    "Solar Installation",
    "Tax Consulting",
    "Painting",
    "Facility Services",
    "Energy Efficiency",
  ]

  return (
    <section ref={sectionRef} className="py-12 bg-[#0a0a0a] border-y border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-8 transform transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-zinc-500 text-lg">Trusted across 30+ industries</p>
        </div>

        {/* Desktop version - 2 rows */}
        <div className="hidden md:block space-y-4">
          <div className="overflow-hidden">
            <div className="animate-scroll-horizontal flex gap-4 whitespace-nowrap">
              {[...industriesRow1, ...industriesRow1].map((industry, index) => (
                <div
                  key={`row1-${industry}-${index}`}
                  className="text-zinc-400 font-medium hover:text-white transition-all duration-300 px-4 py-2 bg-[#111] rounded-lg border border-[#1f1f1f] hover:border-[#333] flex-shrink-0"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-scroll-horizontal-reverse flex gap-4 whitespace-nowrap">
              {[...industriesRow2, ...industriesRow2].map((industry, index) => (
                <div
                  key={`row2-${industry}-${index}`}
                  className="text-zinc-400 font-medium hover:text-white transition-all duration-300 px-4 py-2 bg-[#111] rounded-lg border border-[#1f1f1f] hover:border-[#333] flex-shrink-0"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile version */}
        <div className="md:hidden space-y-3">
          <div className="overflow-hidden">
            <div className="animate-scroll-horizontal flex gap-3 whitespace-nowrap">
              {[...industriesRow1, ...industriesRow1].map((industry, index) => (
                <div
                  key={`mobile-row1-${industry}-${index}`}
                  className="text-zinc-400 text-xs font-medium px-3 py-1.5 bg-[#111] rounded border border-[#1f1f1f] flex-shrink-0"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-scroll-horizontal-reverse flex gap-3 whitespace-nowrap">
              {[...industriesRow2, ...industriesRow2].map((industry, index) => (
                <div
                  key={`mobile-row2-${industry}-${index}`}
                  className="text-zinc-400 text-xs font-medium px-3 py-1.5 bg-[#111] rounded border border-[#1f1f1f] flex-shrink-0"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
