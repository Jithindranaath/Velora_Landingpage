"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function SimpleHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-4 left-0 right-0 z-50 w-full mx-auto max-w-[95%] rounded-[30px] border border-gray-800/50 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image src="/placeholder-logo.png" alt="Irion" width={48} height={48} className="w-12 h-12" />
            <span className="text-3xl font-bold tracking-tight" style={{ color: '#00E5A0' }}>Irion</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            <Link href="/products" className="text-gray-300 hover:text-[#00E5A0] transition-colors">
              Products
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-300 hover:text-[#00E5A0] transition-colors">
                Features
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/features" className="block px-4 py-3 text-gray-300 hover:text-[#00E5A0] hover:bg-gray-800 transition-colors">
                  All Features
                </Link>
                <Link href="/quote" className="block px-4 py-3 text-gray-300 hover:text-[#00E5A0] hover:bg-gray-800 transition-colors">
                  Get a Quote
                </Link>
              </div>
            </div>
            <Link href="/pricing" className="text-gray-300 hover:text-[#00E5A0] transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-[#00E5A0] transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard" className="bg-[#00E5A0] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#00D494] transition-colors">
              Dashboard
            </Link>
          </div>

          <button
            className="md:hidden text-gray-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <Link href="/products" className="text-gray-300 hover:text-[#00E5A0]">Products</Link>
              <Link href="/features" className="text-gray-300 hover:text-[#00E5A0]">All Features</Link>
              <Link href="/quote" className="text-gray-300 hover:text-[#00E5A0]">Get a Quote</Link>
              <Link href="/pricing" className="text-gray-300 hover:text-[#00E5A0]">Pricing</Link>
              <Link href="/contact" className="text-gray-300 hover:text-[#00E5A0]">Contact</Link>
              <Link href="/dashboard" className="bg-[#00E5A0] text-black px-6 py-2 rounded-lg font-semibold text-center">Dashboard</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
