'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import { cn } from '@/lib/utils'
import { Toaster } from '@/components/ui/toaster'
import "leaflet/dist/leaflet.css";

const inter = Inter({ subsets: ['latin'] })

// Since we are using client components for state, metadata should be handled differently
// For simplicity in this step, we will keep it but for production apps, look into generateMetadata
// export const metadata: Metadata = {
//   title: 'Climate & Flower Bloom Tracker',
//   description: 'Monitor climate patterns and flower blooming seasons worldwide',
// }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <title>Climate & Flower Bloom Tracker</title>
        <meta name="description" content="Monitor climate patterns and flower blooming seasons worldwide" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Belleza&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro&display=swap" rel="stylesheet" />
      </head>
      <body className={cn(inter.className, "font-body antialiased")}>
        <div className="flex h-screen bg-background text-foreground">
          <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
          <main className={cn("flex-1 overflow-auto transition-all duration-300", {
            "ml-64": !isCollapsed,
            "ml-20": isCollapsed,
          })}>
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  )
}
