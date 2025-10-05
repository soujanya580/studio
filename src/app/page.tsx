import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-6 bg-background text-foreground h-full">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 py-12">
          <h1 className="text-4xl lg:text-5xl font-bold font-headline text-primary mb-4">
            Welcome to BloomTracker 🌺
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor climate patterns, track flower blooming seasons worldwide, and detect environmental anomalies in real-time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-semibold mb-2 font-headline">Flower Map</h3>
            <p className="text-muted-foreground mb-4">
              Explore flower blooming seasons across different countries and regions including India, Japan, and more.
            </p>
            <Link 
              href="/map"
              className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
              prefetch={true}
            >
              View Map
            </Link>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border">
            <div className="text-4xl mb-4">🌿</div>
            <h3 className="text-xl font-semibold mb-2 font-headline">Ecosystem Health</h3>
            <p className="text-muted-foreground mb-4">
              Analyze pollinator sync, climate risks, and bloom predictions with our AI-powered dashboard.
            </p>
            <Link 
              href="/ecosystem-health"
              className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-lg hover:bg-accent/80 transition-colors"
              prefetch={true}
            >
              View Dashboard
            </Link>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-lg text-center border border-border">
            <div className="text-4xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold mb-2 font-headline">Anomaly Detection</h3>
            <p className="text-muted-foreground mb-4">
              Detect unusual climate patterns and environmental anomalies with advanced algorithms.
            </p>
            <Link 
              href="/anomalies"
              className="inline-block bg-destructive text-destructive-foreground px-6 py-2 rounded-lg hover:bg-destructive/80 transition-colors"
              prefetch={true}
            >
              View Anomalies
            </Link>
          </div>
        </div>

        {/* India Focus Section */}
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-8 border border-border">
          <div className="text-center">
            <h2 className="text-2xl font-bold font-headline mb-4">🇮🇳 Special Focus: India</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Now tracking flower blooms in Karnataka, Bengaluru, and other Indian regions with local flower varieties.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-card/50 p-3 rounded border border-border">
                <div className="text-xl mb-1">🌼</div>
                <div>Jasmine (Karnataka)</div>
              </div>
              <div className="bg-card/50 p-3 rounded border border-border">
                <div className="text-xl mb-1">🌼</div>
                <div>Marigold (Bengaluru)</div>
              </div>
              <div className="bg-card/50 p-3 rounded border border-border">
                <div className="text-xl mb-1">🌹</div>
                <div>Rose (Kashmir)</div>
              </div>
              <div className="bg-card/50 p-3 rounded border border-border">
                <div className="text-xl mb-1">🌺</div>
                <div>Lotus (Kerala)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
