
'use client'

import { useState, useEffect } from 'react'
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { 
  Thermometer, Droplets, Wind, Sun, CloudRain, AlertTriangle,
  TrendingUp, TrendingDown, MapPin, Calendar, Clock
} from 'lucide-react'

// Mock climate data with anomalies
const generateClimateData = (location: string, days: number) => {
  const data = []
  
  // Base values for different locations to make data unique
  const locationBases = {
    tokyo: { temp: 15, rain: 50, humidity: 65, wind: 15 },
    amsterdam: { temp: 10, rain: 60, humidity: 80, wind: 20 },
    kashmir: { temp: 5, rain: 30, humidity: 60, wind: 10 },
    california: { temp: 25, rain: 10, humidity: 50, wind: 12 },
    default: { temp: 15, rain: 50, humidity: 65, wind: 10 }
  };
  
  const base = locationBases[location as keyof typeof locationBases] || locationBases.default;

  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - 1 - i))
    
    // Introduce some anomalies
    const isAnomaly = Math.random() < 0.1
    const anomalyFactor = isAnomaly ? (Math.random() > 0.5 ? 1.8 : 0.4) : 1
    
    const temperature = base.temp + (Math.random() * 10 - 5) * anomalyFactor
    const rainfall = Math.max(0, base.rain + (Math.random() * 40 - 20) * anomalyFactor)
    const humidity = Math.max(0, Math.min(100, base.humidity + (Math.random() * 30 - 15) * anomalyFactor))
    const windSpeed = Math.max(0, base.wind + (Math.random() * 8 - 4) * anomalyFactor)
    
    data.push({
      date: date.toISOString().split('T')[0],
      temperature: Number(temperature.toFixed(1)),
      rainfall: Number(rainfall.toFixed(1)),
      humidity: Number(humidity.toFixed(1)),
      windSpeed: Number(windSpeed.toFixed(1)),
      anomaly: isAnomaly,
      anomalyType: isAnomaly ? (anomalyFactor > 1 ? 'high' : 'low') : 'normal'
    })
  }
  return data
}

const locations = [
  { id: 'tokyo', name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, risk: 'low' },
  { id: 'amsterdam', name: 'Amsterdam, Netherlands', lat: 52.3676, lng: 4.9041, risk: 'medium' },
  { id: 'kashmir', name: 'Kashmir, India', lat: 34.0837, lng: 74.7973, risk: 'high' },
  { id: 'california', name: 'California, USA', lat: 36.7783, lng: -119.4179, risk: 'medium' },
]

const anomalyTypes = [
  { name: 'Temperature Spike', count: 12, severity: 'high', icon: Thermometer },
  { name: 'Heavy Rainfall', count: 8, severity: 'medium', icon: CloudRain },
  { name: 'Drought', count: 5, severity: 'high', icon: Droplets },
  { name: 'High Winds', count: 15, severity: 'low', icon: Wind },
]

export default function ClimateDashboard() {
  const [climateData, setClimateData] = useState<any[]>([])
  const [selectedLocation, setSelectedLocation] = useState('tokyo')
  const [timeRange, setTimeRange] = useState('30d')
  const [anomalies, setAnomalies] = useState<any[]>([])
  const [lastUpdated, setLastUpdated] = useState<string>('')

  useEffect(() => {
    const days = parseInt(timeRange.replace('d', ''), 10);
    const data = generateClimateData(selectedLocation, days);
    setClimateData(data)
    
    // Detect anomalies
    const detectedAnomalies = data.filter(item => item.anomaly)
    setAnomalies(detectedAnomalies)
    setLastUpdated(new Date().toLocaleString())
  }, [selectedLocation, timeRange])

  // Calculate statistics
  const stats = {
    avgTemperature: climateData.reduce((sum, item) => sum + item.temperature, 0) / climateData.length || 0,
    totalRainfall: climateData.reduce((sum, item) => sum + item.rainfall, 0),
    maxWind: Math.max(...climateData.map(item => item.windSpeed)) || 0,
    anomalyCount: anomalies.length
  }

  // Prepare chart data
  const temperatureData = climateData.map(item => ({
    date: item.date,
    temperature: item.temperature,
    anomaly: item.anomaly
  }))

  const rainfallData = climateData.map(item => ({
    date: item.date,
    rainfall: item.rainfall,
    anomaly: item.anomaly
  }))

  const compositeData = climateData.map(item => ({
    date: item.date,
    temperature: item.temperature,
    rainfall: item.rainfall,
    humidity: item.humidity,
    windSpeed: item.windSpeed
  }))

  const riskData = [
    { subject: 'Temperature', A: 85, fullMark: 100 },
    { subject: 'Rainfall', A: 70, fullMark: 100 },
    { subject: 'Humidity', A: 60, fullMark: 100 },
    { subject: 'Wind', A: 45, fullMark: 100 },
    { subject: 'Pressure', A: 30, fullMark: 100 },
  ]

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline">Climate Analysis Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring and anomaly detection</p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-4 rounded-lg shadow">
            <label className="block text-sm font-medium text-card-foreground mb-2">
              <MapPin className="inline w-4 h-4 mr-2" />
              Location
            </label>
            <select 
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full p-2 border border-input bg-background rounded-md"
            >
              {locations.map(loc => (
                <option key={loc.id} value={loc.id}>{loc.name}</option>
              ))}
            </select>
          </div>
          
          <div className="bg-card p-4 rounded-lg shadow">
            <label className="block text-sm font-medium text-card-foreground mb-2">
              <Calendar className="inline w-4 h-4 mr-2" />
              Time Range
            </label>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full p-2 border border-input bg-background rounded-md"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>

          <div className="bg-card p-4 rounded-lg shadow">
            <label className="block text-sm font-medium text-card-foreground mb-2">
              <Clock className="inline w-4 h-4 mr-2" />
              Last Updated
            </label>
            <p className="text-lg font-semibold">{lastUpdated}</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Thermometer className="w-8 h-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Avg Temperature</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.avgTemperature.toFixed(1)}°C
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Droplets className="w-8 h-8 text-cyan-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Rainfall</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.totalRainfall.toFixed(0)}mm
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Wind className="w-8 h-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Max Wind Speed</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.maxWind.toFixed(1)} km/h
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Anomalies Detected</p>
                <p className="text-2xl font-bold text-foreground">{stats.anomalyCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Temperature Trend */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Temperature Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))"/>
                <YAxis stroke="hsl(var(--muted-foreground))"/>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="temperature" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Rainfall Analysis */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Rainfall Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rainfallData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))"/>
                <YAxis stroke="hsl(var(--muted-foreground))"/>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                <Legend />
                <Bar dataKey="rainfall" fill="hsl(var(--chart-2))" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Composite Climate Data */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Composite Climate Data</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={compositeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))"/>
                <YAxis stroke="hsl(var(--muted-foreground))"/>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                <Legend />
                <Area type="monotone" dataKey="temperature" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
                <Area type="monotone" dataKey="humidity" stackId="2" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.3} />
                <Area type="monotone" dataKey="windSpeed" stackId="3" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Risk Assessment */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Climate Risk Assessment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={riskData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                <Radar name="Risk Level" dataKey="A" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Anomalies and Locations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Anomaly Types */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Anomaly Types</h3>
            <div className="space-y-4">
              {anomalyTypes.map((anomaly, index) => (
                <div key={anomaly.name} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center">
                    <anomaly.icon className={`w-5 h-5 mr-3 ${
                      anomaly.severity === 'high' ? 'text-destructive' : 
                      anomaly.severity === 'medium' ? 'text-yellow-500' : 'text-green-500'
                    }`} />
                    <span>{anomaly.name}</span>
                  </div>
                  <span className="font-semibold">{anomaly.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location Risk Levels */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4 font-headline">Location Risk Levels</h3>
            <div className="space-y-4">
              {locations.map(location => (
                <div key={location.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3 text-muted-foreground" />
                    <span>{location.name}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    location.risk === 'high' ? 'bg-destructive/20 text-destructive' :
                    location.risk === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                    'bg-green-500/20 text-green-500'
                  }`}>
                    {location.risk.toUpperCase()} RISK
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Anomalies */}
        <div className="mt-8 bg-card p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 font-headline">Recent Anomalies</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Value</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Severity</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {anomalies.slice(0, 5).map((anomaly, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{anomaly.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {anomaly.anomalyType === 'high' ? 'High' : 'Low'} {Object.keys(anomaly).find(k => k !== 'date' && k !== 'anomaly' && k !== 'anomalyType')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {anomaly.temperature}°C / {anomaly.rainfall}mm / {anomaly.humidity}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        anomaly.anomalyType === 'high' ? 'bg-destructive/20 text-destructive' : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {anomaly.anomalyType.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

