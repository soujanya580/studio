
'use client'

import { useState } from 'react'
import { AlertTriangle, Thermometer, Droplets, Wind, Calendar, MapPin } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { locationsData as allLocations } from '@/lib/mock-data';

const anomaliesData: { [key: string]: any[] } = {
  all: [
    { id: 1, type: 'Temperature Spike', location: 'Bengaluru, India', severity: 'High', value: '38°C', normal: '32°C', date: '2024-03-15', icon: Thermometer, color: 'destructive' },
    { id: 2, type: 'Unexpected Rainfall', location: 'Provence, France', severity: 'Medium', value: '45mm', normal: '15mm', date: '2024-03-14', icon: Droplets, color: 'primary' },
    { id: 3, type: 'High Winds', location: 'Tokyo, Japan', severity: 'Low', value: '35 km/h', normal: '15 km/h', date: '2024-03-13', icon: Wind, color: 'chart-2' },
    { id: 4, type: 'Temperature Drop', location: 'Kashmir, India', severity: 'Medium', value: '-2°C', normal: '5°C', date: '2024-03-12', icon: Thermometer, color: 'primary' },
  ],
  india: [
    { id: 1, type: 'Temperature Spike', location: 'Bengaluru, India', severity: 'High', value: '38°C', normal: '32°C', date: '2024-03-15', icon: Thermometer, color: 'destructive' },
    { id: 4, type: 'Temperature Drop', location: 'Kashmir, India', severity: 'Medium', value: '-2°C', normal: '5°C', date: '2024-03-12', icon: Thermometer, color: 'primary' },
  ],
  japan: [
    { id: 3, type: 'High Winds', location: 'Tokyo, Japan', severity: 'Low', value: '35 km/h', normal: '15 km/h', date: '2024-03-13', icon: Wind, color: 'chart-2' },
  ],
  france: [
      { id: 2, type: 'Unexpected Rainfall', location: 'Provence, France', severity: 'Medium', value: '45mm', normal: '15mm', date: '2024-03-14', icon: Droplets, color: 'primary' },
  ]
};

const colorStyles = {
  destructive: { bg: 'bg-destructive/10', text: 'text-destructive' },
  primary: { bg: 'bg-primary/10', text: 'text-primary' },
  'chart-2': { bg: 'bg-chart-2/10', text: 'text-chart-2' },
};

const severityStyles = {
    High: 'bg-destructive/20 text-destructive',
    Medium: 'bg-yellow-500/20 text-yellow-500',
    Low: 'bg-green-500/20 text-green-500'
};


export default function Anomalies() {
  const [selectedCountry, setSelectedCountry] = useState('all');
  const anomalies = anomaliesData[selectedCountry] || [];

  return (
    <div className="p-6 h-full">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline">Anomaly Detection</h1>
          <p className="text-muted-foreground">Detected climate anomalies and unusual patterns</p>
        </div>

        {/* Filters */}
         <div className="bg-card p-6 rounded-lg shadow border border-border mb-8">
            <h2 className="text-xl font-semibold font-headline mb-4">Filters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    <MapPin className="inline w-4 h-4 mr-2" />
                    Country
                  </label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Countries</SelectItem>
                      {allLocations.countries.map(loc => (
                        <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
            </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg shadow border border-border">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Anomalies</p>
                <p className="text-2xl font-bold text-foreground">{anomalies.length}</p>
              </div>
            </div>
          </div>
           <div className="bg-card p-6 rounded-lg shadow border border-border">
            <div className="flex items-center">
              <Thermometer className="w-8 h-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Temperature</p>
                <p className="text-2xl font-bold text-foreground">{anomalies.filter(a => a.icon === Thermometer).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-card p-6 rounded-lg shadow border border-border">
            <div className="flex items-center">
              <Droplets className="w-8 h-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Rainfall</p>
                <p className="text-2xl font-bold text-foreground">{anomalies.filter(a => a.icon === Droplets).length}</p>
              </div>
            </div>
          </div>
          <div className="bg-card p-6 rounded-lg shadow border border-border">
            <div className="flex items-center">
              <Wind className="w-8 h-8 text-chart-2" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Wind</p>
                <p className="text-2xl font-bold text-foreground">{anomalies.filter(a => a.icon === Wind).length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Anomalies List */}
        <div className="bg-card rounded-lg shadow border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold font-headline">Recent Anomalies</h2>
          </div>
          <div className="divide-y divide-border">
            {anomalies.length > 0 ? anomalies.map((anomaly) => {
              const Icon = anomaly.icon
              const styles = colorStyles[anomaly.color as keyof typeof colorStyles] || colorStyles.primary;
              const severityStyle = severityStyles[anomaly.severity as keyof typeof severityStyles] || severityStyles.Low;
              return (
                <div key={anomaly.id} className="p-6 hover:bg-secondary">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${styles.bg}`}>
                        <Icon className={`w-6 h-6 ${styles.text}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{anomaly.type}</h3>
                        <p className="text-muted-foreground">{anomaly.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-4">
                        <div>
                          <span className="text-sm text-muted-foreground">Detected:</span>
                          <p className="font-medium">{anomaly.value} vs {anomaly.normal}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${severityStyle}`}>
                          {anomaly.severity}
                        </span>
                        <div className="text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 inline mr-1" />
                          {anomaly.date}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }) : (
              <div className="p-6 text-center text-muted-foreground">
                No anomalies to display for the selected country.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
