"use client"

import { ArrowRight, Check } from "lucide-react"

export function FinalCTA() {
  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section className="bg-[#E8FF00] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
          We've Helped 5,000+ Businesses Dominate Cold Email Campaigns
        </h2>

        <p className="text-xl mb-8 max-w-2xl mx-auto text-black/80">
          "We booked almost 1,000 appointments so far with their software & strategies" - Steve Beller, Appreciation Financial
        </p>

        <button
          onClick={scrollToCalendar}
          className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-3 mb-8"
        >
          Book Free Growth Audit
          <ArrowRight className="h-6 w-6" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-black/70">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#3B82F6]" />
            <span>No contracts</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#3B82F6]" />
            <span>No credit card</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#3B82F6]" />
            <span>No risk</span>
          </div>
        </div>
      </div>
    </section>
  )
}
