import type { Metadata } from "next"
import { Instrument_Sans, Jost } from "next/font/google"

import { AppToaster } from "@/components/app-toaster"
import { BottomChrome } from "@/components/bottom-chrome"
import { GoogleAnalytics } from "@/components/google-analytics"
import { getSiteUrlObject } from "@/lib/site-url"
import { getYearsOfExperience } from "@/lib/years-of-experience"

import "./globals.css"

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
})

/** Denní ISR — po Novém roce se počet let aktualizuje bez redeploye. */
export const revalidate = 86400

const siteTitle = "Inkasní kancelář | Vymáhání pohledávek – vymahanidluzniku.cz"

export function generateMetadata(): Metadata {
  const yearsOfExperience = getYearsOfExperience()
  const siteDescription = `Inkasní kancelář s více než ${yearsOfExperience}letou specializací na efektivní vymáhání pohledávek, odkup, upomínkový servis a konsolidaci závazků. Zlín.`

  return {
    metadataBase: getSiteUrlObject(),
    title: {
      default: siteTitle,
      template: "%s | Inkasní kancelář",
    },
    description: siteDescription,
    openGraph: {
      title: siteTitle,
      description: siteDescription,
      type: "website",
      locale: "cs_CZ",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
    },
    icons: {
      icon: "/images/puzzle.png",
    },
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="cs"
      className={`${jost.variable} ${instrumentSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen font-sans">
        {children}
        <GoogleAnalytics />
        <BottomChrome />
        <AppToaster />
      </body>
    </html>
  )
}
