"use client"
import { Target, Database, Search, Mail, MessageSquare, CheckCircle, ArrowRight, Check } from "lucide-react"
import { useState, useEffect } from "react"

export function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSteps, setAnimatedSteps] = useState<boolean[]>([])

  const steps = [
    {
      icon: Target,
      title: "Target",
      description:
        "We identify your most profitable territories right down to the zip code and uncover every decision-maker using Google Maps, LinkedIn, and company websites.",
    },
    {
      icon: Database,
      title: "Build & Prepare",
      description:
        "We set up branded dedicated email accounts with proprietary warming and monitoring ensuring 99.97% inbox deliverability.",
    },
    {
      icon: Search,
      title: "Launch",
      description:
        "Deploy both cold email and call center systems with proven, conversion-optimized sequences for maximum visibility.",
    },
    {
      icon: Mail,
      title: "Engage",
      description:
        "Continuously optimize subject lines, timing, messaging angles, and call scripts to maximize qualified replies.",
    },
    {
      icon: MessageSquare,
      title: "Manage",
      description:
        "Inbox specialists monitor every reply in real time handling objections, follow-ups, and scheduling.",
    },
    {
      icon: CheckCircle,
      title: "Deliver",
      description:
        "Complete lead packages with name, contact info, and context delivered directly to your inbox. Show up and close.",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          steps.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedSteps((prev) => {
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

    const element = document.getElementById("how-it-works-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setAnimatedSteps(new Array(6).fill(false))
  }, [])

  return (
    <section id="how-it-works-section" className="bg-[#0a0a0a] py-20 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Generate More Leads in <span className="text-[#E8FF00]">3 Simple Steps</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Our battle-tested system fills your calendar with prospects who are already saying "yes, I need a quote."
          </p>
        </div>

        {/* Main 3-step process */}
        <div className="space-y-16 mb-20">
          {/* Step 1: Enrichment Engine */}
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="order-2 md:order-1">
              <div className="text-8xl font-black text-[#E8FF00]/10 mb-4">01</div>
              <h3 className="text-sm font-bold text-[#E8FF00] uppercase tracking-wider mb-2">Targeting Engine</h3>
              <h4 className="text-3xl font-bold text-white mb-4">Send-Ready Data, No Guesswork</h4>
              <p className="text-zinc-400 mb-6">
                Bad emails bounce, dirty fields tank personalization, and missing intel leaves money on the table. Our Targeting Engine cleans, verifies, and upgrades every record so your campaigns start with data that delivers.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Email Finder + Validation:</strong> Stacks multiple sources and verifies mailboxes to avoid bounces.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">AI Data Hygiene:</strong> Fixes company names, titles, and casing automatically.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Deep Research:</strong> Pulls fresh insights for persona-specific triggers.</span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2 bg-[#111] border border-[#1f1f1f] rounded-xl p-8">
              <div className="aspect-video bg-[#0a0a0a] rounded-lg flex items-center justify-center">
                <Target className="w-20 h-20 text-[#E8FF00]/50" />
              </div>
            </div>
          </div>

          {/* Step 2: Copywriting Engine */}
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "200ms" }}>
            <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-8">
              <div className="aspect-video bg-[#0a0a0a] rounded-lg flex items-center justify-center">
                <Mail className="w-20 h-20 text-[#E8FF00]/50" />
              </div>
            </div>
            <div>
              <div className="text-8xl font-black text-[#E8FF00]/10 mb-4">02</div>
              <h3 className="text-sm font-bold text-[#E8FF00] uppercase tracking-wider mb-2">Copywriting Engine</h3>
              <h4 className="text-3xl font-bold text-white mb-4">Email-Ready Copy, No Hassle</h4>
              <p className="text-zinc-400 mb-6">
                Templates make you sound like everyone else. Our Copy Engine turns a raw list into persona-perfect, inbox-safe sequences that convert higher than turn & burn templates.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Dynamic AI Copy:</strong> Every send is a fresh variant that beats filters.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Persona Research:</strong> Real-time pain and proof inserts for each prospect.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Custom Frameworks:</strong> PAS, AIDA, Hook-Line-Sinker with QA prompts.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 3: Delivery Engine */}
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "400ms" }}>
            <div className="order-2 md:order-1">
              <div className="text-8xl font-black text-[#E8FF00]/10 mb-4">03</div>
              <h3 className="text-sm font-bold text-[#E8FF00] uppercase tracking-wider mb-2">Delivery Engine</h3>
              <h4 className="text-3xl font-bold text-white mb-4">Meeting-Ready Emails, No Problems</h4>
              <p className="text-zinc-400 mb-6">
                Point-and-shoot sequencers can't protect deliverability. Our Delivery Engine bundles private infrastructure, intelligent sending, and AI-powered campaigns that run at full speed.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Private Infrastructure:</strong> Dedicated servers and auto-rotating IPs.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">Intelligent Sequencing:</strong> Emails fire when prospects are most likely to bite.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-300"><strong className="text-white">AI Personalization:</strong> Context-aware personalization for every message.</span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2 bg-[#111] border border-[#1f1f1f] rounded-xl p-8">
              <div className="aspect-video bg-[#0a0a0a] rounded-lg flex items-center justify-center">
                <CheckCircle className="w-20 h-20 text-[#E8FF00]/50" />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "600ms" }}
        >
          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-[0_0_30px_rgba(232,255,0,0.3)] hover:shadow-[0_0_50px_rgba(232,255,0,0.5)] inline-flex items-center"
          >
            See How This Works for Your Business
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
