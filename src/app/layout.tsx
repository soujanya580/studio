'use client'

import { useState } from 'react'
import { PT_Sans, Belleza, Source_Code_Pro } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import { cn } from '@/lib/utils'
import { Toaster } from '@/components/ui/toaster'
import "leaflet/dist/leaflet.css";

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

const belleza = Belleza({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-belleza',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-source-code-pro',
});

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
      </head>
      <body className={cn(ptSans.variable, belleza.variable, sourceCodePro.variable, "font-body antialiased")}>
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
