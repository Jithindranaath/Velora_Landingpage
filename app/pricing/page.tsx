import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      features: ["Up to 100 transactions/month", "Basic escrow contracts", "Email support", "Standard processing"]
    },
    {
      name: "Professional",
      price: "$99",
      features: ["Up to 1,000 transactions/month", "Advanced escrow contracts", "Priority support", "Fast processing", "NFT certificates"]
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Unlimited transactions", "Custom contracts", "24/7 dedicated support", "Instant processing", "Full API access", "White-label solution"]
    }
  ]

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">Simple, Transparent Pricing</h1>
        <p className="text-gray-400 text-center mb-16 text-lg">Choose the plan that fits your needs</p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-lg p-8 hover:border-[#00E5A0] transition-colors">
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold text-[#00E5A0] mb-6">{plan.price}<span className="text-lg text-gray-400">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#00E5A0] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold">
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
