import { Check } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      title: "Multi-Chain Support",
      description: "Support for Algorand, Ethereum, Polygon, and more blockchain networks"
    },
    {
      title: "Instant Escrow",
      description: "Smart contracts create secure escrow for every transaction automatically"
    },
    {
      title: "NFT Certificates",
      description: "Digital proof of authenticity and ownership for every purchase"
    },
    {
      title: "Zero Forex Fees",
      description: "Pay globally without hidden currency conversion charges"
    },
    {
      title: "Real-Time Settlement",
      description: "Instant payment confirmation and settlement for merchants"
    },
    {
      title: "Advanced Security",
      description: "Bank-level encryption and blockchain-verified transactions"
    }
  ]

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">Powerful Features</h1>
        <p className="text-gray-400 text-center mb-16 text-lg">Everything you need for global crypto payments</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-lg p-8 hover:border-[#00E5A0] transition-colors">
              <Check className="w-10 h-10 text-[#00E5A0] mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
