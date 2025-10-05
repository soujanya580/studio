import Link from 'next/link';
import { Map, LineChart, AlertTriangle, TrendingUp, FlaskConical, Leaf } from 'lucide-react';

export default function Home() {
  return (
    <div className="p-6 bg-background text-foreground h-full">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 py-12">
          <h1 className="text-4xl lg:text-6xl font-bold font-headline text-primary mb-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            Welcome to BloomTracker 🌺
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
            An intelligent platform monitoring the intricate dance between climate and nature's calendar. Explore, analyze, and predict ecosystem changes in real-time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <FeatureCard
            icon={<Map size={32} className="text-primary" />}
            title="Global Flower Map"
            description="Explore an interactive world map visualizing real-time bloom statuses. Track your favorite species from Japanese Cherry Blossoms to Indian Jasmines."
            link="/map"
            linkLabel="View Interactive Map"
          />
          <FeatureCard
            icon={<LineChart size={32} className="text-primary" />}
            title="Ecosystem Health"
            description="Dive into our dashboard to analyze bloom predictions, pollinator synchronization, and climate risks for critical ecosystems."
            link="/ecosystem-health"
            linkLabel="Analyze Health"
          />
          <FeatureCard
            icon={<AlertTriangle size={32} className="text-destructive" />}
            title="Anomaly Detection"
            description="Our AI continuously scans for unusual climate events. Get alerts on temperature spikes, unexpected rainfall, and other environmental anomalies."
            link="/anomalies"
            linkLabel="View Anomalies"
          />
          <FeatureCard
            icon={<TrendingUp size={32} className="text-accent" />}
            title="Trend Analytics"
            description="Uncover long-term patterns with AI-driven analysis. Visualize historical bloom data and phenological shifts over the last 15 years."
            link="/analytics"
            linkLabel="Explore Trends"
          />
        </div>
        
        {/* AI Simulator Section */}
        <div className="bg-gradient-to-br from-card to-secondary rounded-lg p-8 md:p-12 border border-border text-center mb-16">
           <div className="max-w-3xl mx-auto">
            <div className="mb-4 text-primary">
              <FlaskConical size={40} className="mx-auto" />
            </div>
            <h2 className="text-3xl font-bold font-headline mb-4">AI-Powered Scenario Simulator</h2>
            <p className="text-lg text-muted-foreground mb-6">
              What happens if global temperatures rise by 2°C? Use our "What-If" simulator to model climate change scenarios and predict the impact on specific plant species and locations. A powerful tool for researchers and the climate-curious alike.
            </p>
            <Link 
              href="/simulator"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-transform transform hover:scale-105 shadow-lg"
              prefetch={true}
            >
              Run a Simulation
            </Link>
          </div>
        </div>

        {/* India Focus Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8 border border-border">
          <div className="text-center">
            <h2 className="text-2xl font-bold font-headline mb-4">🇮🇳 Special Focus: The Flora of India</h2>
            <p className="text-lg text-muted-foreground mb-6">
              From the valleys of Kashmir to the gardens of Bengaluru, we are continuously expanding our tracking of local flower varieties across India.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <FocusCard icon="🌼" name="Jasmine" region="Karnataka" />
              <FocusCard icon="🌸" name="Jacaranda" region="Bengaluru" />
              <FocusCard icon="🌹" name="Rose" region="Kashmir" />
              <FocusCard icon="🌺" name="Lotus" region="Kerala" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({ icon, title, description, link, linkLabel }: { icon: React.ReactNode, title: string, description: string, link: string, linkLabel: string }) => (
  <div className="bg-card p-6 rounded-lg shadow-lg border border-border flex flex-col">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2 font-headline">{title}</h3>
    <p className="text-muted-foreground mb-4 flex-grow">{description}</p>
    <Link 
      href={link}
      className="inline-block bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/80 transition-colors mt-auto self-start"
      prefetch={true}
    >
      {linkLabel}
    </Link>
  </div>
);

const FocusCard = ({ icon, name, region }: { icon: string, name: string, region: string }) => (
  <div className="bg-card/50 p-3 rounded-lg border border-border/50 hover:bg-card/80 transition-colors">
    <div className="text-2xl mb-1">{icon}</div>
    <div className="font-semibold">{name}</div>
    <div className="text-xs text-muted-foreground">{region}</div>
  </div>
);
