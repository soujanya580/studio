
'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  MapPin,
  Calendar,
  AlertTriangle,
  Bug,
  LineChart as LineChartIcon,
  Leaf,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { bloomSeasonPrediction, BloomSeasonPredictionOutput } from '@/ai/flows/bloom-season-prediction';

const locations = [
  { id: 'kyoto', name: 'Kyoto, Japan', species: 'Cherry Blossoms', pollinator: 'Bees' },
  { id: 'amsterdam', name: 'Amsterdam, Netherlands', species: 'Tulips', pollinator: 'Bees' },
  { id: 'california', name: 'California, USA', species: 'Poppies', pollinator: 'Butterflies' },
  { id: 'kashmir', name: 'Kashmir, India', species: 'Saffron', pollinator: 'Bees' },
  { id: 'bengaluru', name: 'Bengaluru, India', species: 'Jacaranda', pollinator: 'Birds' },
];

// Mock pollinator data - in a real app, this would be from an API or another AI flow
const pollinatorData: { [key: string]: { start: number, end: number, peak: number } } = {
    kyoto: { start: 80, end: 110, peak: 95 }, // Historical pollinator activity
    amsterdam: { start: 90, end: 140, peak: 115 },
    california: { start: 60, end: 120, peak: 90 },
    kashmir: { start: 274, end: 304, peak: 290 },
    bengaluru: { start: 60, end: 150, peak: 105 },
};

function getMonthFromDay(day: number) {
  const date = new Date(new Date().getFullYear(), 0, day);
  return date.toLocaleString('default', { month: 'short' });
}

export default function EcosystemHealthPage() {
  const [selectedLocationId, setSelectedLocationId] = useState('kyoto');
  const [prediction, setPrediction] = useState<BloomSeasonPredictionOutput | null>(null);
  const [loading, setLoading] = useState(true);

  const selectedLocation = useMemo(() => locations.find(loc => loc.id === selectedLocationId)!, [selectedLocationId]);
  const pollinatorActivity = useMemo(() => pollinatorData[selectedLocationId], [selectedLocationId]);

  useEffect(() => {
    const fetchPrediction = async () => {
      if (!selectedLocation) return;
      setLoading(true);
      setPrediction(null);
      try {
        const response = await bloomSeasonPrediction({
          locations: [selectedLocation.name],
          year: new Date().getFullYear(),
        });
        setPrediction(response);
      } catch (error) {
        console.error("Failed to fetch bloom prediction:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPrediction();
  }, [selectedLocation]);

  const locationPrediction = useMemo(() => {
    if (!prediction) return null;
    return prediction.predictions[0];
  }, [prediction]);

  const syncStatus = useMemo(() => {
    if (!locationPrediction || !pollinatorActivity) return { status: 'loading', message: '', color: 'gray', icon: CheckCircle };

    const bloomStart = locationPrediction.peakBloomStartDay;
    const bloomEnd = locationPrediction.peakBloomEndDay;
    const pollinatorStart = pollinatorActivity.start;
    const pollinatorEnd = pollinatorActivity.end;

    const overlap = Math.max(0, Math.min(bloomEnd, pollinatorEnd) - Math.max(bloomStart, pollinatorStart));
    const bloomDuration = bloomEnd - bloomStart;
    const overlapPercentage = bloomDuration > 0 ? (overlap / bloomDuration) * 100 : 0;

    if (overlapPercentage > 70) {
      return { status: 'Synced', message: 'Bloom and pollinator activity are well-aligned.', color: 'text-green-500', icon: CheckCircle };
    } else if (overlapPercentage > 30) {
      return { status: 'Warning', message: 'Potential mismatch. Bloom and pollinator activity are partially misaligned.', color: 'text-yellow-500', icon: AlertTriangle };
    } else {
      return { status: 'Mismatch', message: 'Critical mismatch detected. Pollinators may miss peak bloom.', color: 'text-red-500', icon: XCircle };
    }
  }, [locationPrediction, pollinatorActivity]);


  const chartData = useMemo(() => {
    if (!locationPrediction) return [];
    
    return [
      {
        name: 'Period',
        bloom: [locationPrediction.peakBloomStartDay, locationPrediction.peakBloomEndDay],
        pollinator: [pollinatorActivity.start, pollinatorActivity.end],
      },
    ];
  }, [locationPrediction, pollinatorActivity]);


  return (
    <div className="p-6 h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
            <LineChartIcon className="w-8 h-8 text-primary" />
            Ecosystem Health Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Analyzing bloom predictions, pollinator synchronization, and climate risks.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Analysis Configuration</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  <MapPin className="inline w-4 h-4 mr-2" />
                  Location
                </label>
                <Select value={selectedLocationId} onValueChange={setSelectedLocationId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map(loc => (
                      <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  <Calendar className="inline w-4 h-4 mr-2" />
                  Prediction Year
                </label>
                <Input type="text" value={new Date().getFullYear()} disabled />
              </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bug className="w-5 h-5 text-primary"/> Pollinator & Bloom Sync
                        </CardTitle>
                        <CardDescription>
                            Comparing predicted bloom season for <span className="font-bold text-primary">{selectedLocation.species}</span> with activity of its primary pollinator, the <span className="font-bold text-primary">{selectedLocation.pollinator}</span>.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       {loading || !locationPrediction ? (
                          <Skeleton className="h-[200px] w-full" />
                        ) : (
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart
                                data={chartData}
                                layout="vertical"
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" domain={[0, 365]} tickFormatter={getMonthFromDay} />
                                <YAxis type="category" dataKey="name" width={0} />
                                <Tooltip
                                    formatter={(value: number[], name: string) => {
                                      const label = name === 'bloom' ? 'Bloom' : 'Pollinator';
                                      return [`${getMonthFromDay(value[0])} - ${getMonthFromDay(value[1])}`, label]
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="bloom" name="Bloom Period" fill="hsl(var(--primary))" barSize={30} />
                                <Bar dataKey="pollinator" name="Pollinator Activity" fill="hsl(var(--accent))" barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                       )}
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                 <Card className="h-full">
                     <CardHeader>
                        <CardTitle>AI Sync Analysis</CardTitle>
                        <CardDescription>AI-generated evaluation of ecosystem synchronization.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading || !locationPrediction ? (
                             <div className="space-y-4">
                                <Skeleton className="h-8 w-1/3" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        ) : (
                           <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <syncStatus.icon className={`w-10 h-10 ${syncStatus.color}`} />
                                    <div>
                                        <h3 className={`text-2xl font-bold ${syncStatus.color}`}>{syncStatus.status}</h3>
                                        <p className="text-sm text-muted-foreground">Confidence: {(locationPrediction.confidence * 100).toFixed(0)}%</p>
                                    </div>
                                </div>
                                <p className="p-4 bg-secondary border rounded-md">{syncStatus.message}</p>
                                <div className="text-sm space-y-2 pt-4">
                                    <div className="flex justify-between">
                                        <span className="font-semibold flex items-center gap-1"><Leaf size={14} className="text-primary" /> Predicted Bloom:</span>
                                        <span>{getMonthFromDay(locationPrediction.peakBloomStartDay)} - {getMonthFromDay(locationPrediction.peakBloomEndDay)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold flex items-center gap-1"><Bug size={14} className="text-accent" /> Pollinator Activity:</span>
                                        <span>{getMonthFromDay(pollinatorActivity.start)} - {getMonthFromDay(pollinatorActivity.end)}</span>
                                    </div>
                                </div>
                           </div>
                        )}
                    </CardContent>
                 </Card>
            </div>
        </div>

      </div>
    </div>
  );
}
