import type React from "react"
import "../styles/globals.css"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "../common/tooltip"
import { SimpleHeader } from "@/components/simple-header"
import LiquidEther from "@/components/LiquidEther"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  fallback: [
    "Inter",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Oxygen",
    "Ubuntu",
    "Cantarell",
    "Fira Sans",
    "Droid Sans",
    "Helvetica Neue",
    "sans-serif",
  ],
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  fallback: ["monaco", "monospace"],
})

export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`min-h-svh max-w-[100vw] bg-black text-white ${geistMono.variable} ${geist.variable} font-sans relative`}
      >
        <div className="fixed inset-0 w-full h-full z-0">
          <LiquidEther
            colors={['#00E5A0', '#00D494', '#00C088']}
            mouseForce={20}
            cursorSize={100}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
          />
        </div>
        <ThemeProvider enableSystem attribute="class" defaultTheme="dark">
          <TooltipProvider>
            <div className="relative z-10">
              <SimpleHeader />
              {children}
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export const metadata = {
  generator: "v0.dev",
}
