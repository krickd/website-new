"use client"

import { useState, useEffect } from "react"
import { Clock, Users, TrendingUp, ArrowRight } from "lucide-react"

export function ScarcitySection() {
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

    const element = document.getElementById("scarcity")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const waitingCosts = [
    {
      stat: "$50K+",
      text: "Missing in revenue every quarter you wait",
      icon: Clock,
    },
    {
      stat: "5+",
      text: "Competitors booking YOUR ideal clients right now",
      icon: Users,
    },
    {
      stat: "3x",
      text: "Faster ROI for early adopters vs late movers",
      icon: TrendingUp,
    },
  ]

  return (
    <section id="scarcity" className="bg-[#0a0a0a] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Every Month You Wait Costs You <span className="text-[#E8FF00]">$50,000+</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            While you're thinking it over, your competitors are booking the clients you should be closing.
          </p>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "200ms" }}>
          {waitingCosts.map((item, index) => {
            const IconComponent = item.icon
            return (
              <div 
                key={index} 
                className="text-center p-8 bg-[#111] border border-[#1f1f1f] rounded-xl hover:border-[#333] transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-full flex items-center justify-center mb-6">
                  <IconComponent className="h-8 w-8 text-[#3B82F6]" />
                </div>
                <div className="text-4xl font-black text-[#3B82F6] mb-2">{item.stat}</div>
                <p className="text-zinc-400">{item.text}</p>
              </div>
            )
          })}
        </div>

        {/* Niche Exclusivity */}
        <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "400ms" }}>
          <div className="bg-[#111] border border-[#E8FF00]/20 rounded-xl p-10">
            <h3 className="text-2xl font-bold text-white mb-4">Limited Availability by Market</h3>
            <p className="text-lg text-zinc-400 mb-4">
              We only work with one business per niche in each market to avoid conflicts of interest.
            </p>
            <p className="text-lg mb-8 text-[#E8FF00] font-semibold">
              Once a market is taken, it's closed. Secure your spot before your competitor does.
            </p>
            <button
              onClick={() => {
                const calendarSection = document.getElementById("book-calendar")
                if (calendarSection) {
                  calendarSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
              className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(232,255,0,0.3)] hover:shadow-[0_0_50px_rgba(232,255,0,0.5)] inline-flex items-center gap-2"
            >
              See If Your Market Is Available
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
