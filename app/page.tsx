"use client"

import { useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { IndustriesSection } from "@/components/industries-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { ResultsSnapshot } from "@/components/results-snapshot"
import { HowItWorks } from "@/components/how-it-works"
import { BenefitsGrid } from "@/components/benefits-grid"
import { CompanyLogosSection } from "@/components/company-logos-section"
import { ServicesSection } from "@/components/services-section"
import { CaseStudies } from "@/components/case-studies"
import { WhyChooseUs } from "@/components/why-choose-us"
import { FAQSection } from "@/components/faq-section"
import { SocialProofBanner } from "@/components/social-proof-banner"
import { ScarcitySection } from "@/components/scarcity-section"
import { FinalCTA } from "@/components/final-cta"
import { CalendarSection } from "@/components/calendar-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      setTimeout(() => {
        const elementId = hash.substring(1)
        const element = document.getElementById(elementId)
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 50)
    }
  }, [])

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <IndustriesSection />
      <ProblemSolutionSection />
      <ResultsSnapshot />
      <HowItWorks />
      <BenefitsGrid />
      <CompanyLogosSection />
      <ServicesSection />
      <CaseStudies />
      <WhyChooseUs />
      <FAQSection />
      <SocialProofBanner />
      <ScarcitySection />
      <FinalCTA />
      <CalendarSection />
      <Footer />
    </main>
  )
}
