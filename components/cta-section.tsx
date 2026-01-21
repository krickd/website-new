"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, CheckCircle } from "lucide-react"

export function CTASection() {
  const benefits = ["Free growth audit & strategy session"]

  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section className="py-20 gradient-purple-blue">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white">Ready to Build Your Predictable Pipeline?</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Book a free growth audit and discover exactly how we'll generate qualified leads for your business within
              30 days.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="flex items-center text-purple-100">
              <CheckCircle className="h-5 w-5 text-white mr-3 flex-shrink-0" />
              <span>{benefits[0]}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              placeholder="Enter your business email"
              className="h-12 text-lg bg-white/10 border-white/20 text-white placeholder:text-purple-200"
            />
            <Button
              size="lg"
              onClick={scrollToCalendar}
              className="bg-white text-purple-600 hover:bg-purple-50 h-12 px-8 font-semibold"
            >
              Book Free Audit
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <p className="text-sm text-purple-200">
            Join 200+ businesses already scaling with predictable lead generation
          </p>
        </div>
      </div>
    </section>
  )
}
