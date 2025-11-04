import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black opacity-90" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00E5A0]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00E5A0]/10 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance">
            Velora: Redefining Global Payments
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed text-balance">
            One Platform. Any Chain. Real-World Crypto Payments.
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Seamlessly pay for luxury goods worldwide using USDC and other stablecoins — without forex fees, settlement
            delays, or limits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold text-lg px-8">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#00E5A0] text-[#00E5A0] hover:bg-[#00E5A0] hover:text-black font-bold text-lg px-8 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Global Payments Are Still Broken</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Cross-border commerce still faces high forex fees, slow settlements, transaction limits, and fragmented
              crypto acceptance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Hidden Forex Fees", icon: "💰" },
              { title: "Slow Settlement", icon: "⏱️" },
              { title: "Transaction Limits", icon: "🚫" },
              { title: "Fragmented Acceptance", icon: "🔗" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-950 border border-gray-800 rounded-lg p-6 hover:border-[#00E5A0] transition-colors"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Velora Solves It — Powered by Algorand</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Velora eliminates the friction in high-value, cross-border transactions through multi-chain, instant
              escrow payments backed by blockchain proof.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Instant Escrow Contracts",
                desc: "Smart contracts create instant escrow for secure transactions",
              },
              {
                title: "NFT Proof of Authenticity",
                desc: "Digital certificates ensure authenticity and ownership",
              },
              {
                title: "Unified Multi-Chain Dashboard",
                desc: "Manage all chains from one intuitive interface",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-gray-900 to-gray-950 border border-[#00E5A0]/20 rounded-lg p-8 hover:border-[#00E5A0] transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Pay Globally, Instantly, Securely</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Scan & Initiate", desc: "Scan the merchant's QR code" },
              { step: 2, title: "Escrow Generation", desc: "Smart contract creates instant escrow" },
              { step: 3, title: "Payment Confirmation", desc: "Pay in stablecoins across chains" },
              { step: 4, title: "Digital Proof", desc: "Receive NFT certificate" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-[#00E5A0] text-black rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Merchants */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Speed, Security, and Control for Merchants</h2>
              <ul className="space-y-4">
                {[
                  "Unified multi-chain USDC liquidity view",
                  "Zero settlement risk",
                  "NFT validation tools for warranties and returns",
                  "Built-in liquidity bridge and auto off-ramp",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-[#00E5A0] flex-shrink-0 mt-1" />
                    <span className="text-gray-300">{point}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="mt-8 bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold">
                Join the Merchant Network
              </Button>
            </div>
            <div className="bg-gradient-to-br from-[#00E5A0]/10 to-transparent border border-[#00E5A0]/20 rounded-lg h-96" />
          </div>
        </div>
      </section>

      {/* For Buyers */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-[#00E5A0]/10 to-transparent border border-[#00E5A0]/20 rounded-lg h-96" />
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Luxury Payments, Simplified</h2>
              <ul className="space-y-4">
                {[
                  "Pay globally in USDC, instantly",
                  "No forex fees or card limits",
                  "Receive NFT-backed proof and digital insurance",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-[#00E5A0] flex-shrink-0 mt-1" />
                    <span className="text-gray-300">{point}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="mt-8 bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold">
                Experience Velora Checkout
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Advantage Table */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Velora Stands Apart</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-4 px-6 text-white font-bold">Feature</th>
                  <th className="text-left py-4 px-6 text-gray-400">Traditional Crypto POS</th>
                  <th className="text-left py-4 px-6 text-[#00E5A0]">Velora</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: "Chain Support",
                    traditional: "Single Chain",
                    velora: "Multi-chain (Algorand Core + Bridges)",
                  },
                  { feature: "Settlement", traditional: "Delayed", velora: "Instant Smart Escrow" },
                  { feature: "Authenticity", traditional: "None", velora: "NFT Certificate + Insurance" },
                  { feature: "Liquidity", traditional: "Fragmented", velora: "Unified Cross-Chain Dashboard" },
                  { feature: "Trust Layer", traditional: "Absent", velora: "Tokenized Proof + Escrow" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-800 hover:bg-gray-950 transition-colors">
                    <td className="py-4 px-6 text-white font-semibold">{row.feature}</td>
                    <td className="py-4 px-6 text-gray-400">{row.traditional}</td>
                    <td className="py-4 px-6 text-[#00E5A0]">{row.velora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Building the Trust Layer for Real-World Blockchain Commerce
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Velora bridges decentralized trust with the needs of luxury and enterprise markets. We make high-value
            crypto usable in the real world — securely, instantly, and universally.
          </p>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">A Scalable and Sustainable Ecosystem</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Transaction Fees", desc: "0.5–1%" },
              { title: "NFT Minting Fees", desc: "Per certificate" },
              { title: "Merchant Subscription Tiers", desc: "Tiered access" },
              { title: "Liquidity & Bridging Fees", desc: "V2+" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-gray-900 to-gray-950 border border-[#00E5A0]/20 rounded-lg p-8 text-center hover:border-[#00E5A0] transition-colors"
              >
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-[#00E5A0]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Market */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Who We Empower</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Luxury & High-Value Merchants", icon: "👑" },
              { title: "Cross-Border Businesses", icon: "🌍" },
              { title: "Crypto-Native Buyers", icon: "🔐" },
              { title: "Emerging Markets", icon: "🚀" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-950 border border-gray-800 rounded-lg p-8 text-center hover:border-[#00E5A0] transition-colors"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 bg-black border-t border-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Roadmap to Global Expansion</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                phase: "Phase 1",
                title: "MVP Launch",
                desc: "Algorand + Ethereum Bridge",
              },
              {
                phase: "Phase 2",
                title: "Multi-Chain Scaling",
                desc: "Solana, Polygon",
              },
              {
                phase: "Phase 3",
                title: "Global Expansion",
                desc: "Fintech Cards, NFT Insurance",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="inline-block bg-[#00E5A0] text-black font-bold px-4 py-2 rounded mb-4">
                  {item.phase}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-950 border-t border-gray-900">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
            Velora = Payment. Proof. Possession.
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the network powering the future of real-world blockchain commerce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold text-lg px-8">
              Contact Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#00E5A0] text-[#00E5A0] hover:bg-[#00E5A0] hover:text-black font-bold text-lg px-8 bg-transparent"
            >
              Request a Demo
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
