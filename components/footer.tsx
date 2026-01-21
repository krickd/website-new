import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-16 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="text-2xl font-bold">
              Leads<span className="text-[#E8FF00]">Local</span>
            </div>
            <p className="text-zinc-500 text-sm">
              Building predictable B2B lead pipelines for high-ticket service businesses.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Navigation</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <a href="#book-calendar" className="hover:text-white transition-colors">
                  Request a Demo
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Legal</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Subscribe to our newsletter</h4>
            <p className="text-zinc-500 text-sm">
              Join 13,472 sales pros getting insane results following our systems & strategies.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-[#111] border border-[#1f1f1f] rounded-lg px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E8FF00]"
              />
              <button className="bg-[#E8FF00] hover:bg-[#d4eb00] text-black px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1f1f1f] pt-8 text-center text-zinc-600 text-sm">
          <p>Copyright &copy; Lead Engine LLC All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
