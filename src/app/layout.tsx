import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "DocuSift - Local Document Explorer",
  description: "Client-side document explorer for massive text archives",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090b] text-cyan-50">
        {children}
      </body>
    </html>
  )
}