"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"

function AnimatedCounter({ end, duration = 2000, suffix = "", prefix = "" }: { end: number; duration?: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let startTime: number
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime
            const progress = Math.min((currentTime - startTime) / duration, 1)
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(easeOutQuart * end))
            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(end)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration, hasAnimated])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

export function SocialProofBanner() {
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

    const element = document.getElementById("social-proof-banner")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="social-proof-banner" className="relative py-20 overflow-hidden bg-[#E8FF00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-4">
            We've Helped Businesses Generate{" "}
            <span className="text-black">
              $<AnimatedCounter end={53} suffix="M+" />
            </span>{" "}
            in Revenue
          </h2>
          <p className="text-xl text-black/80 mb-10 max-w-3xl mx-auto">
            "We booked $8M in roofing jobs from 260 leads in just a few months" - Carl Inkman, Lower Mainland Roofing
          </p>

          {/* Stats Row */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "300ms" }}>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black text-black mb-2">
                <AnimatedCounter end={53} prefix="$" suffix=".2M" />
              </div>
              <div className="text-black/70 font-medium">Client Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black text-black mb-2">
                <AnimatedCounter end={30} suffix="+" />
              </div>
              <div className="text-black/70 font-medium">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-black text-black mb-2">
                <AnimatedCounter end={8} suffix=".2x" />
              </div>
              <div className="text-black/70 font-medium">Avg ROI</div>
            </div>
          </div>

          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className={`bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold py-5 px-10 rounded-full text-lg transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "500ms" }}
          >
            Start Generating Leads Today
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
