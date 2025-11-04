import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  const products = [
    {
      name: "Velora Pay",
      description: "Instant crypto payments for luxury goods worldwide",
      features: ["Multi-chain support", "Instant settlement", "Zero forex fees"]
    },
    {
      name: "Velora Escrow",
      description: "Smart contract-based escrow for secure transactions",
      features: ["Automated escrow", "Dispute resolution", "Blockchain verified"]
    },
    {
      name: "Velora NFT",
      description: "Digital certificates of authenticity and ownership",
      features: ["Proof of purchase", "Warranty tracking", "Resale verification"]
    }
  ]

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">Our Products</h1>
        <p className="text-gray-400 text-center mb-16 text-lg">Comprehensive solutions for global crypto payments</p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-lg p-8 hover:border-[#00E5A0] transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">{product.name}</h3>
              <p className="text-gray-400 mb-6">{product.description}</p>
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, j) => (
                  <li key={j} className="text-gray-300 text-sm">• {feature}</li>
                ))}
              </ul>
              <Button className="w-full bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold">
                Learn More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
