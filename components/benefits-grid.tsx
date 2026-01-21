"use client"

import { useState, useEffect } from "react"
import { 
  Zap, 
  Target, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Shield 
} from "lucide-react"

export function BenefitsGrid() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("benefits-grid")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const benefits = [
    {
      icon: Target,
      title: "Eliminate manual data cleaning",
      description: "Auto-enrich, validate, and dedupe leads—no spreadsheets ever again.",
    },
    {
      icon: DollarSign,
      title: "Spend less money on data",
      description: "Waterfall email finders get you more leads at the lowest cost.",
    },
    {
      icon: Zap,
      title: "Reduce deliverability problems",
      description: "Private IPs, AI copy, and smart warmup keep you in the inbox.",
    },
    {
      icon: Clock,
      title: "Write email copy that converts",
      description: "AI crafts persona-specific emails that spark replies and meetings.",
    },
    {
      icon: TrendingUp,
      title: "Waste less time managing campaigns",
      description: "Autopilot manages replies, lists, and sequences while you sell.",
    },
    {
      icon: Shield,
      title: "Guaranteed market exclusivity",
      description: "Lock out your competition. One business per niche per market.",
    },
  ]

  return (
    <section id="benefits-grid" className="bg-[#3B82F6] py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            How You Can <span className="text-[#E8FF00]">Benefit</span> from LeadsLocal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div
                key={index}
                className={`group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transition-all duration-500 hover:bg-white/20 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-[#E8FF00] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="h-6 w-6 text-black" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA Button */}
        <div className={`text-center mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "600ms" }}>
          <button
            onClick={() => document.getElementById("book-calendar")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-black hover:bg-zinc-900 text-white px-10 py-5 rounded-full text-lg font-bold transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2"
          >
            Start Generating Leads
            <span className="text-[#E8FF00]">→</span>
          </button>
        </div>

        {/* Scrolling text banner */}
        <div className="mt-16 overflow-hidden">
          <div className="animate-scroll-horizontal flex gap-8">
            {[...Array(4)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-8 flex-shrink-0">
                <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20">
                  <div className="w-2 h-2 rounded-full bg-[#E8FF00]"></div>
                  <span className="text-white font-medium whitespace-nowrap">Want to accelerate sales?</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20">
                  <div className="w-2 h-2 rounded-full bg-[#E8FF00]"></div>
                  <span className="text-white font-medium whitespace-nowrap">Want to generate deals?</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20">
                  <div className="w-2 h-2 rounded-full bg-[#E8FF00]"></div>
                  <span className="text-white font-medium whitespace-nowrap">Want cold email on autopilot?</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20">
                  <div className="w-2 h-2 rounded-full bg-[#E8FF00]"></div>
                  <span className="text-white font-medium whitespace-nowrap">Want to win customers faster?</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
