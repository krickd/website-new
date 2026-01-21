"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"

export function ProblemSolutionSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("problem-solution-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const problems = [
    {
      number: "01",
      problem: "Inconsistent Lead Flow Kills Growth",
      problemDetail: "Most service businesses rely on referrals and word-of-mouth—which means feast or famine months. You can't scale what you can't predict, and hoping for the phone to ring isn't a growth strategy.",
      solution: "Predictable Pipeline System",
      solutionDetail: "Our dual-channel cold email + call center system generates a consistent flow of qualified leads every month. No more wondering where your next job is coming from—we fill your calendar on autopilot."
    },
    {
      number: "02", 
      problem: "Lead Gen Services Burn Your Budget",
      problemDetail: "HomeAdvisor, Angi, and other platforms sell the same lead to 5+ competitors. You're paying top dollar to race to the bottom, competing on price instead of value. The ROI rarely makes sense.",
      solution: "100% Exclusive Leads",
      solutionDetail: "Every lead we generate is exclusively yours. No shared leads, no bidding wars. You're the only one they hear from, which means higher close rates and better margins on every job."
    },
    {
      number: "03",
      problem: "Hiring SDRs Is Expensive & Risky", 
      problemDetail: "A single SDR costs $60K-$100K+ per year when you factor in salary, benefits, training, and tools. And there's no guarantee they'll perform. Most businesses can't afford that gamble.",
      solution: "SDR Output Without The Payroll",
      solutionDetail: "Get the output of a full sales development team at a fraction of the cost. Our systems and specialists do the prospecting, outreach, and appointment setting—you just show up and close deals."
    },
  ]

  return (
    <section id="problem-solution-section" className="bg-[#0a0a0a] py-20 relative overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8FF00]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Why Your Lead Gen Is{" "}
            <span className="text-zinc-500">Stuck In Neutral</span>
          </h2>
          <p className="text-xl text-zinc-500">
            (And How to Shift Gears Fast)
          </p>
        </div>

        <div className="space-y-6">
          {problems.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setActiveSection(index)}
              onMouseLeave={() => setActiveSection(null)}
            >
              <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden hover:border-[#333] transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Problem Side */}
                  <div className="p-8 border-b md:border-b-0 md:border-r border-[#1f1f1f] relative">
                    <div className="absolute top-4 left-4 text-7xl font-black text-zinc-800">{item.number}</div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-zinc-500"></div>
                        <span className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Problem</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{item.problem}</h3>
                      <p className="text-zinc-400 leading-relaxed">{item.problemDetail}</p>
                    </div>
                  </div>

                  {/* Solution Side */}
                  <div className="p-8 bg-[#0f0f0f] relative">
                    <div className="absolute top-1/2 -left-3 transform -translate-y-1/2 hidden md:block">
                      <ArrowRight className={`h-6 w-6 text-[#E8FF00] transition-transform duration-300 ${activeSection === index ? "translate-x-1" : ""}`} />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-[#3B82F6]"></div>
                        <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">Solution</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-[#E8FF00] mb-4">{item.solution}</h3>
                      <p className="text-zinc-300 leading-relaxed">{item.solutionDetail}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "800ms" }}
        >
          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(232,255,0,0.3)] hover:shadow-[0_0_50px_rgba(232,255,0,0.5)] inline-flex items-center gap-2"
          >
            Get Your Custom Growth Plan
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
