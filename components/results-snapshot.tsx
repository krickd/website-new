"use client"

import { useState, useEffect, useRef } from "react"
import { BarChart3, Calendar, Handshake, Star } from "lucide-react"

export function ResultsSnapshot() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState([0, 0, 0])
  const sectionRef = useRef<HTMLElement>(null)

  const stats = [
    {
      value: "$2.4M",
      numericValue: 2400000,
      label: "in Pipeline in 90 Days",
      description: "For a commercial roofing business",
      icon: BarChart3,
    },
    {
      value: "22.4",
      numericValue: 22.4,
      label: "Leads Per Month",
      description: "Delivered to our clients on average",
      icon: Calendar,
    },
    {
      value: "$53.2M+",
      numericValue: 53200000,
      label: "in Closed Deals",
      description: "Generated for our clients",
      icon: Handshake,
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          stats.forEach((stat, index) => {
            let start = 0
            const end = stat.numericValue
            const duration = 2000
            const increment = end / (duration / 16)

            const timer = setInterval(() => {
              start += increment
              if (start >= end) {
                setCounters((prev) => {
                  const newCounters = [...prev]
                  newCounters[index] = end
                  return newCounters
                })
                clearInterval(timer)
              } else {
                setCounters((prev) => {
                  const newCounters = [...prev]
                  newCounters[index] = Math.floor(start)
                  return newCounters
                })
              }
            }, 16)
          })
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const formatCounter = (value: number, originalValue: string) => {
    if (originalValue.includes("M")) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (originalValue.includes("%")) {
      return `${value}%`
    } else if (originalValue.includes(".")) {
      return value.toFixed(1)
    }
    return value.toLocaleString()
  }

  return (
    <section id="results" ref={sectionRef} className="bg-[#0a0a0a] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Proven Results for High-Ticket <span className="text-[#E8FF00]">Service Businesses</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what we've delivered for businesses just like yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-8 text-center hover:border-[#333] transition-all duration-300">
                  <div className="w-12 h-12 mx-auto mb-4 bg-[#E8FF00]/10 border border-[#E8FF00]/20 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-[#E8FF00]" />
                  </div>

                  <div className="text-5xl md:text-6xl font-bold text-[#E8FF00] mb-4">
                    {isVisible
                      ? stat.value.includes("+")
                        ? `${formatCounter(counters[index], stat.value)}+`
                        : formatCounter(counters[index], stat.value)
                      : "0"}
                  </div>

                  <div className="text-xl font-semibold text-white mb-2">{stat.label}</div>
                  <div className="text-zinc-500">{stat.description}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Testimonial */}
        <div
          className={`max-w-3xl mx-auto bg-[#111] border border-[#1f1f1f] rounded-xl p-8 transform transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#E8FF00] text-[#E8FF00]" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-medium text-white italic mb-4">
              "Best leads I've ever received compared to any other lead generation company."
            </blockquote>
            <cite className="text-[#E8FF00] font-semibold">— Alina Lalic, Bright Star Cleans</cite>
          </div>
        </div>
      </div>
    </section>
  )
}
