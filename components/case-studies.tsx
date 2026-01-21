import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"

export function CaseStudies() {
  const cases = [
    {
      company: "FloodPros, USA",
      industry: "Restoration Services",
      result: "$1M+ in new revenue",
      timeframe: "first year",
      description:
        "Built a systematic referral partnership campaign that transformed FloodPros from storm-dependent revenue to a predictable multi 7-figure revenue stream.",
      metrics: [
        { label: "Referral Leads", value: "213" },
        { label: "Partnerships", value: "55" },
        { label: "ROI", value: "71x" },
      ],
    },
    {
      company: "Western Montana Roofing",
      industry: "Roofing Services",
      result: "$1.5M in pipeline",
      timeframe: "2 months",
      description:
        "Built a three-pronged campaign strategy generating direct commercial opportunities, referral partnerships, and reactivating cold prospects.",
      metrics: [
        { label: "Direct Opps", value: "29" },
        { label: "Referral Leads", value: "47" },
        { label: "Reactivated", value: "12" },
      ],
    },
    {
      company: "Lower Mainland Roofing",
      industry: "Commercial Roofing",
      result: "$8M in jobs",
      timeframe: "6 months",
      description:
        "Generated 260 qualified commercial roofing leads resulting in $4M in proposals within the first 10 days, scaling to $8M in contracted work.",
      metrics: [
        { label: "Leads", value: "260" },
        { label: "Proposal Value", value: "$8M" },
        { label: "Largest Deal", value: "$1.8M" },
      ],
    },
  ]

  const testimonials = [
    {
      quote: "24 restoration calls scheduled in just the first two weeks. Incredible results.",
      name: "Eric Argueta",
      title: "Complete Flood Restoration",
      image: "/professional-male-business-owner-headshot.jpg",
    },
    {
      quote: "Leads Local has been a valuable asset. I found two of my top clients from their leads.",
      name: "Jennifer Cho",
      title: "Golden Coast Cleaning Services",
      image: "/professional-asian-woman-business-owner-headshot.jpg",
    },
    {
      quote: "They connected us with partners and customers in our local area. The results speak for themselves.",
      name: "Andy Paynter",
      title: "Arrow Exterior Design",
      image: "/professional-contractor-headshot.png",
    },
    {
      quote: "Our campaign was profitable from month one. The opportunities keep coming in.",
      name: "Anthony Allen",
      title: "Allen Capital & Antson Enterprises",
      image: "/executive-business-owner-headshot.jpg",
    },
    {
      quote: "I recently won a bid to do 4 locations with a 5th pending. I couldn't have done it without them.",
      name: "Otis Johnson",
      title: "JJS Commercial Cleaning",
      image: "/professional-african-american-business-owner-heads.jpg",
    },
    {
      quote: "Quality leads turned into meaningful relationships and new revenue.",
      name: "Peyton Lee",
      title: "Building Waters, Inc.",
      image: "/professional-business-executive-headshot.jpg",
    },
  ]

  return (
    <section id="case-studies" className="py-20 bg-[#0a0a0a] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            They Took Home the <span className="text-[#E8FF00]">Gold</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            See how we've helped businesses like yours build predictable, profitable lead generation systems.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {cases.map((caseStudy, index) => (
            <div 
              key={index} 
              className="bg-[#111] border border-[#1f1f1f] rounded-xl p-8 hover:border-[#333] transition-all duration-300"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{caseStudy.company}</h3>
                  <p className="text-zinc-500 text-sm">{caseStudy.industry}</p>
                </div>

                <div>
                  <div className="text-3xl font-bold text-[#E8FF00]">{caseStudy.result}</div>
                  <div className="text-zinc-500">in {caseStudy.timeframe}</div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">{caseStudy.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1f1f1f]">
                  {caseStudy.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="font-bold text-white">{metric.value}</div>
                      <div className="text-xs text-zinc-500">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent border-[#333] text-zinc-300 hover:bg-[#1f1f1f] hover:text-white"
                  asChild
                >
                  <Link href={`/case-studies#${caseStudy.company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                    Read Full Case Study
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="overflow-hidden">
          <div className="animate-scroll-horizontal flex gap-6">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[400px] bg-[#111] border border-[#1f1f1f] rounded-xl p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E8FF00] text-[#E8FF00]" />
                  ))}
                </div>
                <blockquote className="text-zinc-300 leading-relaxed mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="rounded-full object-cover border border-[#333]"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                    <div className="text-zinc-500 text-xs">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
