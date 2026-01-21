"use client"

export function TrustedBySection() {
  const companies = [
    "Apollo.io",
    "Salesforce",
    "HubSpot",
    "Outreach",
    "ZoomInfo",
    "Clay",
    "Octave",
    "HighLevel",
    "HeyReach",
  ]

  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-lg text-slate-300 font-semibold">Trusted by industry leaders:</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-horizontal space-x-12">
            {/* First set of companies */}
            {companies.map((company, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 text-slate-300 font-bold text-xl hover:text-purple-400 transition-colors duration-300"
              >
                {company}
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {companies.map((company, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 text-slate-300 font-bold text-xl hover:text-purple-400 transition-colors duration-300"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
