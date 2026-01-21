"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, TrendingUp, Users, DollarSign, Award } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"

export default function CaseStudiesPage() {
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      // Remove the # from the hash
      const elementId = hash.substring(1)
      const element = document.getElementById(elementId)
      if (element) {
        // Scroll to the element with some offset for the header
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }, 100)
      }
    } else {
      // If no hash, scroll to top
      window.scrollTo(0, 0)
    }
  }, [])

  const detailedCases = [
    {
      id: "floodpros-usa",
      company: "FloodPros, USA",
      industry: "Restoration Services",
      location: "Florida",
      result: "$1M+ Revenue",
      timeframe: "12 months",
      roi: "71x",
      challenge:
        "FloodPros needed consistent revenue beyond storm-related spikes. They recognized the potential in referral partnerships but lacked a systematic approach to connect with property managers, HOAs, and insurance agents.",
      solution:
        "Leads Local built a targeted cold email system for property managers, HOAs, insurance brokers, and adjusters. We deployed automated follow-ups and positioned FloodPros with key differentiators like insurance direct invoicing and guaranteed completion dates.",
      results: [
        "Generated 213 referral partner leads and established 55 official partnerships",
        "Achieved $1M+ revenue within 12 months of implementation",
        "Built sustainable referral network across multiple Florida markets",
        "Created predictable revenue streams beyond seasonal storm work",
      ],
      metrics: [
        { label: "Referral Leads", value: "213", icon: Users },
        { label: "Official Partnerships", value: "55", icon: Award },
        { label: "Revenue in first 6 months", value: "$250K", icon: DollarSign },
        { label: "Revenue During Hurricane Season", value: "$1M+", icon: TrendingUp },
      ],
      testimonial: {
        quote:
          "As an Emergency Response professional who helps people with insurance and property devastation everyday, I am lucky to have Leads Local helping our restoration organization with their referral system implementation powered by AI. This is a business owner's dream for value-add networking that becomes leads and deals quickly! Our investment ROI has already been achieved for the year with Leads Local. Thanks for all the training and enthusiastic support Mike!",
        author: "Jamal Lally",
        title: "FloodPros, USA",
      },
    },
    {
      id: "western-montana-roofing",
      company: "Western Montana Roofing",
      industry: "Roofing Services",
      location: "Missoula, Montana",
      result: "$1.5M in New Pipeline",
      timeframe: "2 months",
      roi: "Undeniable",
      challenge:
        "Western Montana Roofing faced three major challenges: consistently securing large-scale commercial roofing jobs, building a long-term referral network with complementary local businesses, and re-engaging cold prospects who had received proposals months ago but never moved forward.",
      solution:
        "Leads Local designed a three-pronged campaign strategy: Direct Job Campaign targeting commercial property owners and facility managers, Referral Partnership Campaign with local insurance agents and contractors, and Reactivation Campaign to re-engage 70+ cold leads with tailored messaging.",
      results: [
        "Generated 29 commercial roofing opportunities in first 2 months, creating $1.5M in new pipeline",
        "Secured 47 referral partnership leads, several immediately sending commercial and residential jobs",
        "Reignited conversations with 12 of 70 past prospects, resulting in multiple full roof installations",
        "Created multi-channel revenue engine driving continuous returns across all three campaigns",
      ],
      metrics: [
        { label: "Commercial Opportunities", value: "29", icon: Users },
        { label: "Referral Partnership Leads", value: "47", icon: Award },
        { label: "New Pipeline", value: "$1.5M", icon: DollarSign },
        { label: "Reignited Projects", value: "12", icon: TrendingUp },
      ],
      testimonial: {
        quote:
          "Working with Leads Local has been a game-changer for us. The campaigns brought in direct opportunities, helped us establish strong referral partnerships, and even revived old deals we thought were gone. The ROI has been undeniable, and it's set us up for long-term growth.",
        author: "Zach Westre",
        title: "Owner, Western Montana Roofing",
      },
    },
    {
      id: "lower-mainland-roofing",
      company: "Lower Mainland Roofing",
      industry: "Commercial Roofing",
      location: "British Columbia, Canada",
      result: "$8M in Contracted Work",
      timeframe: "From 260 leads",
      roi: "Still Processing Opportunities",
      challenge:
        "Lower Mainland Roofing needed a consistent pipeline of high-quality commercial roofing leads. Operating in a competitive market, they required a systematic approach to reach decision-makers at commercial properties while maximizing the value of every opportunity generated.",
      solution:
        "Leads Local launched a targeted outbound campaign focusing on commercial property owners, facility managers, and property management companies. We deployed personalized outreach sequences highlighting Lower Mainland Roofing's commercial expertise, reliability, and competitive pricing for large-scale projects.",
      results: [
        "Generated 260 qualified commercial roofing leads",
        "Secured $4M in proposals within the first 10 days of outreach",
        "Closed a massive $1.8M deal for 40 buildings (750,000 sq ft) with 6-year fee collection",
        "Total contracted work reached $8M with opportunities still being processed",
      ],
      metrics: [
        { label: "Qualified Leads", value: "260", icon: Users },
        { label: "First 10 Days Proposals", value: "$4M", icon: TrendingUp },
        { label: "Largest Single Deal", value: "$1.8M", icon: Award },
        { label: "Total Contracted Work", value: "$8M", icon: DollarSign },
      ],
      testimonial: {
        quote:
          "These guys are awesome. I'm buried in good leads. In 10 days we have made contact with over 100 good leads and started proposals on 4 million in work just from their campaign. I know most companies that approach us we don't even respond to. These guys are the real thing.",
        author: "Carl Inkman",
        title: "Owner, Lower Mainland Roofing",
      },
    },
    {
      id: "icon-fire-prevention",
      company: "Icon Fire Prevention Inc.",
      industry: "Hood Cleaning Services",
      location: "Corona, CA",
      result: "112 Hood Cleaning Leads",
      timeframe: "2 months",
      roi: "73% Close Rate",
      challenge:
        "Icon Fire Prevention Inc. needed a consistent flow of commercial kitchen clients for their hood cleaning services. Operating in a competitive Southern California market, they required a systematic approach to reach decision-makers at restaurants, hotels, and commercial kitchens while building recurring client relationships.",
      solution:
        "Leads Local deployed both cold email and call center systems to target commercial kitchen decision-makers. We crafted personalized outreach emphasizing fire safety compliance, recurring service benefits, and Icon Fire's reputation for reliability and thoroughness in hood cleaning services.",
      results: [
        "Generated 112 commercial kitchen leads seeking hood cleaning services in first two months",
        "Achieved 73% close rate converting leads into recurring hood cleaning clients",
        "Established clients requiring services every 2-3 months creating predictable recurring revenue",
        "Rapidly expanding into new territories and hiring additional service technicians to handle growth",
      ],
      metrics: [
        { label: "Hood Cleaning Leads", value: "112", icon: Users },
        { label: "Close Rate", value: "73%", icon: TrendingUp },
        { label: "Recurring Clients", value: "82+", icon: Award },
        { label: "Service Frequency", value: "2-3 mo", icon: DollarSign },
      ],
      testimonial: {
        quote:
          "The lead quality from Leads Local has been exceptional. We're booked solid with recurring commercial kitchen clients, and we've had to hire additional technicians to keep up with demand. This system has transformed our business from chasing leads to managing growth.",
        author: "Owner",
        title: "Icon Fire Prevention Inc.",
      },
    },
    {
      id: "treasure-state-kitchen-exhaust",
      company: "Treasure State Kitchen Exhaust",
      industry: "Hood Cleaning Services",
      location: "Helena, Montana",
      result: "59 Hood Cleaning Leads",
      timeframe: "3 months",
      roi: "64% Close Rate",
      challenge:
        "Treasure State Kitchen Exhaust faced the unique challenge of operating in a rural Montana market with limited commercial kitchen density. They needed a targeted approach to identify and reach every potential client in their service region while competing against larger companies from nearby metropolitan areas.",
      solution:
        "Despite the rural market challenges, Leads Local implemented a dual-channel approach using cold email and call center systems to reach every commercial kitchen in their service area. We emphasized Treasure State's local presence, personalized service, and understanding of Montana's unique business environment to differentiate them from larger competitors.",
      results: [
        "Generated 59 commercial kitchen leads seeking hood cleaning services in first 3 months",
        "Achieved 64% close rate in a low-density rural market",
        "Converted leads into recurring hood cleaning clients providing stable revenue",
        "Growing business operations quickly using proven lead generation systems",
      ],
      metrics: [
        { label: "Hood Cleaning Leads", value: "59", icon: Users },
        { label: "Close Rate", value: "64%", icon: TrendingUp },
        { label: "Recurring Clients", value: "38+", icon: Award },
        { label: "Market Coverage", value: "Rural", icon: DollarSign },
      ],
      testimonial: {
        quote:
          "We didn't think our rural market could support this kind of growth, but Leads Local proved us wrong. They helped us find and close commercial kitchen clients we didn't even know existed in our area. The quality of leads and the close rate have exceeded our expectations.",
        author: "Owner",
        title: "Treasure State Kitchen Exhaust",
      },
    },
    {
      id: "airlite-hood-cleaning",
      company: "Airlite Hood Cleaning",
      industry: "Kitchen Exhaust Cleaning Services",
      location: "Nashville, Tennessee",
      result: "77 Hood Cleaning Leads",
      timeframe: "2 months",
      roi: "52% Close Rate",
      challenge:
        "Airlite Hood Cleaning operated in the competitive Nashville market where numerous hood cleaning services competed for the same commercial kitchen clients. They needed a differentiated approach to stand out and secure recurring service contracts with restaurants, hotels, and institutional kitchens.",
      solution:
        "Leads Local implemented a comprehensive outbound strategy combining cold email and call center systems to reach commercial kitchen decision-makers throughout Nashville and surrounding areas. We positioned Airlite's expertise, compliance focus, and customer service excellence to differentiate them in the crowded marketplace.",
      results: [
        "Generated 77 hood cleaning leads with commercial kitchens seeking recurring services in first two months",
        "Achieved 52% close rate converting leads into new recurring clients",
        "Established consistent revenue stream from new commercial kitchen clients",
        "Built foundation for continued growth in Nashville's expanding restaurant scene",
      ],
      metrics: [
        { label: "Hood Cleaning Leads", value: "77", icon: Users },
        { label: "Close Rate", value: "52%", icon: TrendingUp },
        { label: "New Clients", value: "40+", icon: Award },
        { label: "Market", value: "Nashville", icon: DollarSign },
      ],
      testimonial: {
        quote:
          "Leads Local delivered exactly what they promised. The leads were high-quality commercial kitchens actually looking for hood cleaning services. Our close rate has been strong, and we've built a solid base of recurring clients that keeps our schedule full month after month.",
        author: "Owner",
        title: "Airlite Hood Cleaning",
      },
    },
  ]

  return (
    <main className="min-h-screen bg-slate-950">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link href="/" className="inline-flex items-center text-slate-300 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="text-center space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-white animate-fade-up">
              Real Results from
              <span className="gradient-text-purple-blue block mt-2">Real Businesses</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto animate-fade-up animation-delay-200">
              See the detailed stories behind our most successful client transformations. These aren't just numbers –
              they're complete business transformations.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Case Studies */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {detailedCases.map((caseStudy, index) => (
              <div
                key={caseStudy.id}
                id={caseStudy.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <Card className="bg-slate-900/50 border-slate-700 backdrop-blur-sm hover:bg-slate-900/70 transition-all duration-500">
                  <CardContent className="p-12">
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                      <div className="space-y-2">
                        <h2 className="text-3xl font-bold text-white">{caseStudy.company}</h2>
                        <div className="flex items-center space-x-4 text-slate-300">
                          <span>{caseStudy.industry}</span>
                          <span>•</span>
                          <span>{caseStudy.location}</span>
                        </div>
                      </div>
                      <div className="mt-4 lg:mt-0 text-right">
                        <div className="text-3xl font-bold gradient-text-purple-blue">{caseStudy.result}</div>
                        <div className="text-slate-300">in {caseStudy.timeframe}</div>
                        <div className="text-lg font-semibold text-green-400 mt-1">{caseStudy.roi} ROI</div>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                      {caseStudy.metrics.map((metric, metricIndex) => (
                        <div
                          key={metricIndex}
                          className="text-center p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-purple-500/50 transition-colors"
                        >
                          <metric.icon className="w-8 h-8 mx-auto mb-3 text-purple-400" />
                          <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                          <div className="text-sm text-slate-400">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Story Sections */}
                    <div className="grid lg:grid-cols-3 gap-8 mb-12">
                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center">
                          <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                          The Challenge
                        </h3>
                        <p className="text-slate-300 leading-relaxed">{caseStudy.challenge}</p>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          Our Solution
                        </h3>
                        <p className="text-slate-300 leading-relaxed">{caseStudy.solution}</p>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          The Results
                        </h3>
                        <ul className="space-y-2">
                          {caseStudy.results.map((result, resultIndex) => (
                            <li key={resultIndex} className="text-slate-300 flex items-start">
                              <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-lg p-8 border border-purple-500/20">
                      <blockquote className="text-lg text-slate-200 italic mb-4">
                        "{caseStudy.testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                          {caseStudy.testimonial.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{caseStudy.testimonial.author}</div>
                          <div className="text-slate-400">{caseStudy.testimonial.title}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-t border-slate-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Write Your Own Success Story?</h2>
          <p className="text-xl text-slate-300 mb-8">
            These results aren't accidents. They're the outcome of proven systems and strategic execution. Let's build
            your predictable pipeline next.
          </p>
          <Link href="/#book-calendar">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-border">
              Book My Free Growth Audit
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
