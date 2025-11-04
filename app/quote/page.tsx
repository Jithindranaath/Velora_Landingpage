"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    details: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Quote request:", formData)
    alert("Quote request submitted! We'll get back to you soon.")
  }

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Get a Custom Quote</h1>
        <p className="text-gray-400 text-center mb-12">Tell us about your needs and budget</p>

        <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-lg p-8 space-y-6">
          <div>
            <label className="block text-white mb-2">Name *</label>
            <input
              type="text"
              required
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#00E5A0] focus:outline-none"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-white mb-2">Email *</label>
            <input
              type="email"
              required
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#00E5A0] focus:outline-none"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-white mb-2">Company</label>
            <input
              type="text"
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#00E5A0] focus:outline-none"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-white mb-2">Your Budget *</label>
            <input
              type="text"
              required
              placeholder="e.g., $10,000 - $50,000"
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#00E5A0] focus:outline-none"
              value={formData.budget}
              onChange={(e) => setFormData({...formData, budget: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-white mb-2">Project Details *</label>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your requirements..."
              className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#00E5A0] focus:outline-none"
              value={formData.details}
              onChange={(e) => setFormData({...formData, details: e.target.value})}
            />
          </div>

          <Button type="submit" className="w-full bg-[#00E5A0] text-black hover:bg-[#00D494] font-bold text-lg py-6">
            Submit Quote Request
          </Button>
        </form>
      </div>
    </div>
  )
}
