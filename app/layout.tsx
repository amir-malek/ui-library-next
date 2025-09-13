import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Fancy UI Demo - Next.js",
  description: "Next.js demo application showcasing Fancy UI component library",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}