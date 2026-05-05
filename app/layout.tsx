import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DomainWatch — Monitor Domain Portfolios for Expiry & Value',
  description: 'Track domain expiration dates, renewal costs, and estimated values. Automated alerts for domain investors and web agencies managing client portfolios.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f37e11e-db0a-4aba-b893-08da2d878e97"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
