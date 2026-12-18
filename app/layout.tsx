import Footer from "@/components/footer/Footer"
import Nav from "@/components/nav/Nav"
import { ThemeProvider } from "@/components/ThemeProvider"
import CrtOverlay from "@/components/CrtOverlay"
import { DiscordEmbed } from "@/lib/discord"

import "@/css/globals.css"
import { Metadata } from "next"
import React, { ReactNode } from "react"

export const metadata: Metadata = {
  metadataBase: new URL("https://wayback09.github.io"),
  title: {
    default: "wayback",
    template: "wayback | %s",
  },
  icons: {
    icon: "/logo.jpg",
  },
  openGraph: {
    title: {
      default: "wayback",
      template: "wayback | %s",
    },
    description: "Hi, I'm wayback!",
    images: "/logo.jpg",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="font-mono antialiased">
      <head>
        <DiscordEmbed />
      </head>
      <body className="relative flex min-h-screen flex-col">
        <ThemeProvider>
          <CrtOverlay />
          <Nav />
          <div className="flex min-h-160 flex-1 flex-col px-4 py-10 sm:px-8 sm:py-16">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
