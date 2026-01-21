import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function ROIStorySection() {
  return (
    <section className="py-20 gradient-purple-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="text-6xl font-bold text-white">43%</div>
            <div className="text-xl text-purple-100">Average increase in qualified meetings within 60 days</div>
          </div>

          <div className="space-y-6 text-white">
            <h2 className="text-3xl font-bold">The ROI Story Our Clients Love to Tell</h2>
            <p className="text-lg text-purple-100 leading-relaxed">
              "We went from struggling to find quality prospects to having a predictable pipeline of $10K+ deals. Leads
              Local didn't just deliver leads—they delivered revenue."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full"></div>
              <div>
                <div className="font-semibold">Sarah Chen</div>
                <div className="text-purple-200">CEO, TechScale Solutions</div>
              </div>
            </div>
            <Button variant="secondary" className="bg-white text-purple-600 hover:bg-purple-50">
              Read Full Case Study
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
