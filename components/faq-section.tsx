"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "What makes you different from HomeAdvisor or Angi?",
    answer:
      "Those companies sell the same lead to multiple contractors. We deliver exclusive leads straight to your inbox that are yours alone. No bidding wars, no wasted time.",
  },
  {
    question: "What if my market is already taken?",
    answer:
      "We only work with one client per niche per market. If your spot is open, you can lock it in before your competitor does. Once it's taken, it's gone.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Most clients start seeing qualified leads in the first 2–3 weeks after launch. Some close deals within the first 30 days.",
  },
  {
    question: "What if this doesn't work in my industry?",
    answer:
      "We've generated $53M+ in closed deals across 30+ industries. During your Growth Audit, we'll show you data from your niche before you commit.",
  },
  {
    question: "Are the leads really qualified?",
    answer:
      "Absolutely. Every lead has replied to our outreach showing interest and are either seeking a quote, a call, or an in-person meeting. These aren't cold lists, they're warm opportunities ready to convert.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            FAQs about <span className="text-[#E8FF00]">LeadsLocal</span>
          </h2>
          <p className="text-xl text-zinc-400">
            Get answers to the most common questions
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-[#111] border border-[#1f1f1f] rounded-lg overflow-hidden transition-all duration-300 hover:border-[#333]"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1f1f1f] flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4 text-[#E8FF00]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#E8FF00]" />
                  )}
                </div>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-zinc-400 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
