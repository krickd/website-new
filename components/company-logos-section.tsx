"use client"

export function CompanyLogosSection() {
  const companies = ["Apollo.io", "Salesforce", "HubSpot", "ZoomInfo", "Clay", "Octave", "HighLevel", "HeyReach"]

  return (
    <section className="py-12 bg-[#0a0a0a] border-y border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-sm text-zinc-500 uppercase tracking-wider">An alternative to:</p>
        </div>

        {/* Desktop version */}
        <div className="hidden md:block relative overflow-hidden">
          <div className="flex animate-scroll-horizontal gap-12">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`company-${index}`}
                className="flex-shrink-0 text-zinc-400 font-bold text-xl hover:text-white transition-colors duration-300"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile version */}
        <div className="md:hidden relative overflow-hidden">
          <div className="flex animate-scroll-horizontal gap-8">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`mobile-company-${index}`}
                className="flex-shrink-0 text-zinc-400 font-semibold text-base hover:text-white transition-colors duration-300 whitespace-nowrap"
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
