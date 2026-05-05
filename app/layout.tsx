import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Data Deletion Automator — Automate GDPR deletion requests across your tech stack',
  description: 'Connects to common SaaS tools, automates user data deletion workflows, maintains compliance audit trails, and generates deletion reports for EU-facing SaaS companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="912bdc68-c247-402b-a22d-21045b0b19d5"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
