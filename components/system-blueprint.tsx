"use client"

import { ArrowRight, Target, Users, Calendar, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"

export function SystemBlueprint() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedCards, setAnimatedCards] = useState<boolean[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          animatedCards.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedCards((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 150)
          })
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("system-blueprint-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [animatedCards])

  useEffect(() => {
    setAnimatedCards(new Array(4).fill(false))
  }, [])

  const steps = [
    {
      icon: Target,
      title: "Prospecting",
      description: "AI-powered research identifies your ideal buyers and referral partners",
    },
    {
      icon: Users,
      title: "Qualification",
      description: "Multi-touch sequences that pre-qualify prospects before they hit your calendar",
    },
    {
      icon: Calendar,
      title: "Booking",
      description: "Automated scheduling with qualified prospects ready to discuss their needs",
    },
    {
      icon: TrendingUp,
      title: "ROI Tracking",
      description: "Real-time dashboard showing pipeline value and campaign performance",
    },
  ]

  return (
    <section id="system-blueprint-section" className="py-20 bg-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-full animate-float blur-xl"></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full animate-float blur-xl"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center space-y-4 mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-4xl font-bold text-white">The System That Delivers Results</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Our proven 4-step process transforms cold prospects into qualified conversations, with full transparency at
            every stage.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div
                className={`bg-slate-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-700 border border-slate-600 hover-lift hover-glow ${
                  animatedCards[index] ? "animate-slide-in-up" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center justify-center w-12 h-12 gradient-purple-blue rounded-lg mb-4 animate-gradient-shift hover:animate-pulse-glow">
                  <step.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 transition-all duration-500 ${
                    animatedCards[index] ? "animate-slide-in-right" : "opacity-0 translate-x-4"
                  }`}
                  style={{ transitionDelay: `${index * 150 + 300}ms` }}
                >
                  <ArrowRight className="h-6 w-6 text-slate-500 animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
