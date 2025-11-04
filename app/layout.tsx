import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'آژانس هوش مصنوعی - مشاوره و هوشمندسازی کسب و کار',
  description: 'بررسی، طراحی و اجرای اتوماسیون های هوشمند برای کسب و کارها',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          rel="stylesheet"
          type="text/css"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
