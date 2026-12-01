import type { Metadata } from 'next'
import '../globals.css'
import { poppins } from '../fonts'

// Admin is a separate root layout (the public site's root layout lives in
// app/[lang]) and stays English-only.
export const metadata: Metadata = {
  title: 'Admin | Clin Corp',
  robots: { index: false, follow: false },
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased bg-dark text-white">{children}</body>
    </html>
  )
}
