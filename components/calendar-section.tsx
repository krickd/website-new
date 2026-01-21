"use client"

import { useEffect } from "react"
import { Check } from "lucide-react"

export function CalendarSection() {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://link.leadslocal.io/js/form_embed.js"
    script.type = "text/javascript"
    document.body.appendChild(script)

    const style = document.createElement("style")
    style.textContent = `
      #zYbGc4mRpMB7R82hT9p8_1755092983787 {
        background: #111111 !important;
        border-radius: 12px !important;
        border: 1px solid #1f1f1f !important;
      }
      
      #zYbGc4mRpMB7R82hT9p8_1755092983787 * {
        color: white !important;
        background-color: transparent !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.body.removeChild(script)
      document.head.removeChild(style)
    }
  }, [])

  return (
    <section
      id="book-calendar"
      className="bg-[#0a0a0a] py-20 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Book Your Free <span className="text-[#E8FF00]">Growth Audit</span>
        </h2>
        <p className="text-zinc-400 text-lg mb-8 max-w-2xl mx-auto">
          Discover exactly how we'll generate consistent, high-value leads for your business.
        </p>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500 mb-12">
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

        <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden">
          <iframe
            src="https://link.leadslocal.io/widget/booking/zYbGc4mRpMB7R82hT9p8"
            style={{
              width: "100%",
              border: "none",
              overflow: "hidden",
              minHeight: "600px",
              display: "block",
            }}
            scrolling="no"
            id="zYbGc4mRpMB7R82hT9p8_1755092983787"
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
