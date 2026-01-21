"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Handshake, BarChart3, Check } from "lucide-react"

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 9,
    hours: 14,
    minutes: 21,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev

        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }

        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="text-center text-sm text-white mb-4">
      <div className="font-medium text-zinc-400 mb-1">Expires in:</div>
      <div className="font-mono font-bold text-[#E8FF00] text-lg">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </div>
    </div>
  )
}

export function ServicesSection() {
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

    const element = document.getElementById("services")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const services = [
    {
      icon: Mail,
      title: "Direct Job Campaigns",
      description: "Target decision-makers who need your services right now. Perfect for winning new clients directly.",
      features: [
        "Custom prospect research",
        "Personalized outreach sequences",
        "A/B tested messaging",
        "Real-time optimization",
      ],
      price: "$2,000",
      period: "/month",
      popular: false,
    },
    {
      icon: BarChart3,
      title: "Full-Service Management",
      description:
        "Deploy both cold email and call center systems for maximum results.",
      features: [
        "Complete campaign management",
        "Cold email + call center outreach",
        "Dedicated account manager",
        "Weekly performance reports",
        "Continuous optimization",
      ],
      price: "$3,500",
      period: "/month",
      popular: true,
    },
    {
      icon: Handshake,
      title: "Referral Partnership Campaigns",
      description: "Connect with businesses who can send you consistent, high-quality referrals month after month.",
      features: [
        "Partner ecosystem mapping",
        "Relationship-building sequences",
        "Joint venture proposals",
        "Partnership tracking",
      ],
      price: "$2,000",
      period: "/month",
      popular: false,
    },
  ]

  return (
    <section
      id="services"
      className="py-20 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Subtle background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#1f1f1f] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Choose The Plan That's <span className="text-[#E8FF00]">Right For You</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            Whether you need direct clients or referral partners, we have the proven campaigns to scale your revenue predictably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-[#111] border rounded-xl overflow-hidden transition-all duration-300 hover:border-[#333] ${
                service.popular 
                  ? "border-[#E8FF00] shadow-[0_0_30px_rgba(232,255,0,0.15)]" 
                  : "border-[#1f1f1f]"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {service.popular && (
                <div className="absolute top-0 left-0 right-0 bg-[#E8FF00] text-black text-center py-2 text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <div className={`p-8 ${service.popular ? "pt-14" : ""}`}>
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-zinc-400">{service.description}</p>
                </div>

                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-white">{service.price}</span>
                  <span className="text-zinc-500">{service.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm text-zinc-300">
                      <Check className="w-5 h-5 text-[#3B82F6] mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToCalendar}
                  className={`w-full py-4 rounded-full font-bold transition-all duration-300 ${
                    service.popular
                      ? "bg-[#E8FF00] hover:bg-[#d4eb00] text-black shadow-[0_0_20px_rgba(232,255,0,0.3)]"
                      : "bg-[#1f1f1f] hover:bg-[#333] text-white border border-[#333]"
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Special offers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Low-Risk offer */}
          <div className="bg-[#111] border border-[#3B82F6]/50 rounded-xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#3B82F6] text-white px-4 py-1 text-xs font-bold rounded-bl-lg">
              LIMITED TIME
            </div>
            
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Low-Risk Lead Generation</h3>
              <p className="text-zinc-400 text-sm mb-6">Only 60 day commitment</p>
              
              <CountdownTimer />

              <div className="flex items-center justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">$200</div>
                  <div className="text-sm text-zinc-500">per lead</div>
                </div>
                <div className="w-px h-12 bg-[#333]"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">$1,000</div>
                  <div className="text-sm text-zinc-500">deposit to start</div>
                </div>
              </div>

              <button
                onClick={scrollToCalendar}
                className="w-full bg-[#3B82F6] hover:bg-[#2563eb] text-white py-4 rounded-full font-bold transition-all duration-300"
              >
                Claim Offer
              </button>
            </div>
          </div>

          {/* Whale Campaign */}
          <div className="bg-[#111] border border-[#E8FF00]/50 rounded-xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#E8FF00] text-black px-4 py-1 text-xs font-bold rounded-bl-lg">
              10X RESULTS
            </div>
            
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Whale Campaign</h3>
              <p className="text-zinc-400 text-sm mb-2">Cold email + call center systems</p>
              <p className="text-[#3B82F6] text-sm mb-6">Up to 70,000 businesses contacted monthly</p>

              <div className="flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">$5,000</div>
                  <div className="text-sm text-zinc-500">per month</div>
                </div>
              </div>

              <button
                onClick={scrollToCalendar}
                className="w-full bg-[#E8FF00] hover:bg-[#d4eb00] text-black py-4 rounded-full font-bold transition-all duration-300 shadow-[0_0_20px_rgba(232,255,0,0.3)]"
              >
                Get 10x Results
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
