import './globals.css'

export const metadata = {
  title: 'TapCard Rosario - Tarjetas NFC Premium | Networking de Lujo',
  description: 'La tarjeta de presentación del futuro. Diseño premium en negro mate y dorado. Compartí tu información en 1 segundo con tecnología NFC.',
  keywords: 'tarjetas nfc, tarjetas digitales, networking, rosario, argentina, tarjetas inteligentes, business card',
  openGraph: {
    title: 'TapCard Rosario - Networking de Lujo',
    description: 'Compartí tu información de contacto en 1 segundo con tecnología NFC premium',
    type: 'website',
    locale: 'es_AR',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
