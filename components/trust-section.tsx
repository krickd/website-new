export function TrustSection() {
  const logos = ["Apollo.io", "Salesforce", "HubSpot", "Outreach", "ZoomInfo", "LinkedIn"]

  return (
    <section className="py-12 bg-slate-900 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <p className="text-slate-300 font-medium">Trusted by 200+ businesses to generate over $50M in closed deals</p>

          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {logos.map((logo, index) => (
              <div key={index} className="text-slate-500 font-semibold text-lg">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
