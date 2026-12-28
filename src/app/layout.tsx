import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Marco from '@/components/Marco'
import './globals.css'

const figtree = localFont({ src: '../fonts/figtree.woff2', weight: '300 900', variable: '--figtree', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://daniagarcia.pages.dev'),
  title: { default: 'Dan | Art Design', template: '%s | Dan' },
  description: 'Dan. Modelo, directora creativa, directora audiovisual y directora de arte.',
  icons: '/img/icono-dan.png',
  openGraph: {
    title: 'Dan | Art Design',
    description: 'Modelo, directora creativa, directora audiovisual y directora de arte.',
    images: ['/img/retrato-1.jpg'],
    locale: 'es_MX',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={figtree.variable}>
      <body><Marco>{children}</Marco></body>
    </html>
  )
}
