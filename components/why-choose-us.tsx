"use client"

import { Check, X } from "lucide-react"
import { useState, useEffect } from "react"

export function WhyChooseUs() {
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

    const element = document.getElementById("why-choose-us-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const comparisons = [
    {
      feature: "Time to Launch",
      inHouse: "3-6 months to hire & train",
      leadsLocal: "Launch in 14-21 days",
    },
    {
      feature: "Monthly Cost",
      inHouse: "$8K-15K+ (salary + benefits)",
      leadsLocal: "Starting at $2,000/month",
    },
    {
      feature: "Results Guarantee",
      inHouse: "No guarantees",
      leadsLocal: "Guaranteed results",
    },
    {
      feature: "Expertise Level",
      inHouse: "Learning on your dime",
      leadsLocal: "Proven systems & experience",
    },
    {
      feature: "Scalability",
      inHouse: "Limited by team size",
      leadsLocal: "Unlimited scaling potential",
    },
  ]

  return (
    <section id="why-choose-us-section" className="bg-[#0a0a0a] py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Why Businesses Choose <span className="text-[#E8FF00]">LeadsLocal</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Compare the real costs and benefits of building in-house vs. partnering with proven experts.
          </p>
        </div>

        {/* Comparison Table */}
        <div
          className={`bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "200ms" }}
        >
          {/* Header */}
          <div className="grid grid-cols-3 border-b border-[#1f1f1f]">
            <div className="p-6">
              <span className="text-zinc-500 font-medium">Feature</span>
            </div>
            <div className="p-6 border-l border-[#1f1f1f] bg-[#0f0f0f]">
              <span className="text-zinc-400 font-medium">In-House SDR Team</span>
            </div>
            <div className="p-6 border-l border-[#E8FF00]/20 bg-[#E8FF00]/5">
              <span className="text-[#E8FF00] font-bold">LeadsLocal</span>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((comparison, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 border-b border-[#1f1f1f] last:border-b-0 transition-all duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: `${(index + 1) * 100 + 300}ms` }}
            >
              <div className="p-4 md:p-6">
                <span className="font-medium text-white text-sm md:text-base">{comparison.feature}</span>
              </div>
              <div className="p-4 md:p-6 border-l border-[#1f1f1f] bg-[#0f0f0f]">
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-zinc-500 flex-shrink-0" />
                  <span className="text-zinc-400 text-sm md:text-base">{comparison.inHouse}</span>
                </div>
              </div>
              <div className="p-4 md:p-6 border-l border-[#E8FF00]/20 bg-[#E8FF00]/5">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#3B82F6] flex-shrink-0" />
                  <span className="text-white font-medium text-sm md:text-base">{comparison.leadsLocal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "800ms" }}>
          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(232,255,0,0.3)] hover:shadow-[0_0_50px_rgba(232,255,0,0.5)]"
          >
            See How We Compare for Your Business
          </button>
        </div>
      </div>
    </section>
  )
}
