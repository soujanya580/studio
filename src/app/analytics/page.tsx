
'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { TrendingUp, GitCommit, Bot, Zap, Clock } from 'lucide-react'
import { historicalBloomComparison, HistoricalBloomComparisonOutput } from '@/ai/flows/historical-bloom-comparison'
import { Skeleton } from '@/components/ui/skeleton'

const AnalyticsPage = () => {
  const [globalTrendData, setGlobalTrendData] = useState<any[]>([])
  const [regionalShiftData, setRegionalShiftData] = useState<any[]>([])
  const [aiAnalysis, setAiAnalysis] = useState<HistoricalBloomComparisonOutput | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [globalRes, regionalRes] = await Promise.all([
          fetch('/api/bloom-data?dataset=global_trend'),
          fetch('/api/bloom-data?dataset=regional_shift'),
        ])
        const globalData = await globalRes.json()
        const regionalData = await regionalRes.json()
        setGlobalTrendData(globalData)
        setRegionalShiftData(regionalData)

        // Trigger AI analysis
        const analysis = await historicalBloomComparison({
          historicalData: JSON.stringify(regionalData.map((d: any) => ({ region: d.region, day: d.historical }))),
          groundTruthData: JSON.stringify(regionalData.map((d: any) => ({ region: d.region, day: d.current }))),
          analysisFocus: 'Shift in bloom start day across different regions.'
        })
        setAiAnalysis(analysis)

      } catch (error) {
        console.error("Failed to fetch analytics data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="p-6 h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-primary" />
            Trend Analytics
          </h1>
          <p className="text-muted-foreground mt-2">
            Analyzing historical bloom data to uncover long-term trends and phenological shifts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Global Bloom Intensity Trend (2010-2024)</CardTitle>
                <CardDescription>Normalized vegetation index showing overall plant activity over the years.</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <Skeleton className="h-[300px] w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={globalTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                      <Legend />
                      <Line type="monotone" dataKey="intensity" name="Bloom Intensity" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Regional Phenological Shift</CardTitle>
                <CardDescription>Comparison of historical vs. current average bloom start day of the year.</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <Skeleton className="h-[300px] w-full" />
                ) : (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={regionalShiftData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="region" stroke="hsl(var(--muted-foreground))" />
                      <YAxis label={{ value: 'Day of Year', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }} stroke="hsl(var(--muted-foreground))"/>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                      <Legend />
                      <Bar dataKey="historical" fill="hsl(var(--chart-2))" name="Historical Avg." />
                      <Bar dataKey="current" fill="hsl(var(--primary))" name="Current Year" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </div>

          {/* AI Analysis Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-gradient-to-br from-primary/10 to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-6 h-6 text-primary" />
                  AI Analysis: Historical Shift
                </CardTitle>
                <CardDescription>AI-generated summary of the observed phenological shifts.</CardDescription>
              </CardHeader>
              <CardContent>
                {loading && !aiAnalysis ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-10 w-1/2 mt-4" />
                  </div>
                ) : aiAnalysis ? (
                  <div className="space-y-4 text-sm">
                    <div>
                      <h4 className="font-semibold mb-2">Summary</h4>
                      <p className="text-muted-foreground p-3 bg-background/50 rounded-md border border-border/50">{aiAnalysis.summary}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Key Findings</h4>
                      <ul className="space-y-2">
                        {aiAnalysis.keyFindings.map((finding, index) => (
                          <li key={index} className="p-3 bg-background/50 rounded-md border border-border/50">
                            <p className="font-medium text-foreground">{finding.shift}</p>
                            <p className="text-muted-foreground text-xs mt-1">Impact: {finding.impact}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between pt-4 text-xs text-muted-foreground">
                      <span>Confidence Level: <strong>{aiAnalysis.confidenceLevel}</strong></span>
                      <Clock className="w-3 h-3 inline-block" />
                    </div>
                  </div>
                ) : (
                  <div className="text-destructive">Failed to load AI analysis.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
