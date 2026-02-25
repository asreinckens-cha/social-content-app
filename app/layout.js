import './globals.css'

export const metadata = {
  title: 'Content Repurposer',
  description: 'Turn long-form content into social media posts with AI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
