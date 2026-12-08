import type { Metadata } from "next"
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { AquariumBackground } from "@/components/AquariumBackground"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "Matthew Dworkin | Associate Software Engineer at L3Harris",
  description: "Associate Software Engineer at L3Harris Technologies in Palm Bay, FL. Georgia Tech CS '26 — I build high-assurance software and developer tools other engineers actually adopt.",
  keywords: ["software engineer", "FPGA", "AI", "full-stack", "systems engineering"],
  authors: [{ name: "Matthew Dworkin" }],
  openGraph: {
    title: "Matthew Dworkin | Associate Software Engineer at L3Harris",
    description: "Associate Software Engineer at L3Harris Technologies in Palm Bay, FL. Georgia Tech CS '26 — I build high-assurance software and developer tools other engineers actually adopt.",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} font-sans`}>
        <AquariumBackground />
        <div className="relative z-10">
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
