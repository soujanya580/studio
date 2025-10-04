import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent/80 flex items-center justify-center">
      <div className="text-center text-foreground">
        <h1 className="text-6xl font-bold mb-8 font-headline">🌸 BloomWatch</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-foreground/80">
          Advanced climate monitoring, analysis, and anomaly detection platform
        </p>
        <div className="space-x-4">
          <Link 
            href="/dashboard"
            className="bg-card text-card-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-card/80 transition-colors"
          >
            📊 View Dashboard
          </Link>
          <Link 
            href="/map"
            className="bg-transparent border-2 border-card text-card-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-card hover:text-card-foreground transition-colors"
          >
            🗺️ View Map
          </Link>
        </div>
      </div>
    </div>
  )
}
