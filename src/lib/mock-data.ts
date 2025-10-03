
// Mock data to simulate preprocessed satellite information.
// In a real application, this would come from a backend that processes NASA MODIS NDVI data.

export type Location = {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
}

export const LOCATIONS: Location[] = [
  { id: 'global', name: 'Global', center: [20, 0], zoom: 2 },
  { id: 'india', name: 'India', center: [20.5937, 78.9629], zoom: 5 },
  { id: 'bengaluru', name: 'Bengaluru, India', center: [12.9716, 77.5946], zoom: 12 },
  { id: 'kyoto', name: 'Kyoto, Japan', center: [35.0116, 135.7681], zoom: 11 },
  { id: 'california', name: 'California, USA', center: [36.7783, -119.4179], zoom: 6 },
  { id: 'netherlands', name: 'Netherlands', center: [52.1326, 5.2913], zoom: 8 },
]

export const MOCK_YEARS = Array.from({ length: 15 }, (_, i) => 2010 + i);

export const MOCK_BLOOM_DATA = [
  // Amazon Rainforest
  { id: 1, lat: -3.4653, lng: -62.2159, year: 2010, region: "Amazon Rainforest", bloom_intensity: 0.7 },
  { id: 2, lat: -3.4653, lng: -62.2159, year: 2015, region: "Amazon Rainforest", bloom_intensity: 0.75 },
  { id: 3, lat: -3.4653, lng: -62.2159, year: 2024, region: "Amazon Rainforest", bloom_intensity: 0.8 },
  
  // Congo Basin
  { id: 4, lat: 0.737, lng: 23.656, year: 2010, region: "Congo Basin", bloom_intensity: 0.65 },
  { id: 5, lat: 0.737, lng: 23.656, year: 2018, region: "Congo Basin", bloom_intensity: 0.68 },
  { id: 6, lat: 0.737, lng: 23.656, year: 2024, region: "Congo Basin", bloom_intensity: 0.72 },

  // California Superbloom
  { id: 7, lat: 35.27, lng: -119.8, year: 2017, region: "California, USA", bloom_intensity: 0.9 },
  { id: 8, lat: 35.27, lng: -119.8, year: 2019, region: "California, USA", bloom_intensity: 0.95 },
  { id: 9, lat: 35.27, lng: -119.8, year: 2023, region: "California, USA", bloom_intensity: 0.88 },
  { id: 10, lat: 34.0522, lng: -118.2437, year: 2024, region: "California, USA", bloom_intensity: 0.92 },

  // Japan Cherry Blossoms
  { id: 11, lat: 35.0116, lng: 135.7681, year: 2012, region: "Kyoto, Japan", bloom_intensity: 0.85 },
  { id: 12, lat: 35.0116, lng: 135.7681, year: 2021, region: "Kyoto, Japan", bloom_intensity: 0.9 },
  { id: 13, lat: 35.0116, lng: 135.7681, year: 2024, region: "Kyoto, Japan", bloom_intensity: 0.95 },

  // Netherlands Tulip Fields
  { id: 14, lat: 52.291, lng: 4.542, year: 2015, region: "Lisse, Netherlands", bloom_intensity: 0.8 },
  { id: 15, lat: 52.291, lng: 4.542, year: 2024, region: "Lisse, Netherlands", bloom_intensity: 0.85 },
  
  // Australia Wildflowers
  { id: 16, lat: -31.6, lng: 116.0, year: 2018, region: "Western Australia", bloom_intensity: 0.7 },
  { id: 17, lat: -31.6, lng: 116.0, year: 2022, region: "Western Australia", bloom_intensity: 0.78 },
  
  // India - Valley of Flowers & more
  { id: 18, lat: 30.727, lng: 79.58, year: 2024, region: "Valley of Flowers, India", bloom_intensity: 0.88 },
  { id: 19, lat: 28.6139, lng: 77.2090, year: 2024, region: "New Delhi, India", bloom_intensity: 0.6 },
  { id: 20, lat: 19.0760, lng: 72.8777, year: 2024, region: "Mumbai, India", bloom_intensity: 0.5 },
  { id: 21, lat: 12.9716, lng: 77.5946, year: 2024, region: "Bengaluru, India", bloom_intensity: 0.85 },


  // Generic data points for other years
  ...MOCK_YEARS.flatMap(year => [
      { id: 100+year, lat: 40.7128, lng: -74.0060, year, region: "North America East", bloom_intensity: Math.random() * 0.4 + 0.3 },
      { id: 200+year, lat: 51.5074, lng: -0.1278, year, region: "Western Europe", bloom_intensity: Math.random() * 0.3 + 0.5 },
      { id: 300+year, lat: -25.2744, lng: 133.7751, year, region: "Australia Central", bloom_intensity: Math.random() * 0.2 + 0.1 },
      { id: 400+year, lat: 20.5937, lng: 78.9629, year, region: "India", bloom_intensity: Math.random() * 0.5 + 0.4 },
      { id: 500+year, lat: 30.727, lng: 79.58, year, region: "Valley of Flowers, India", bloom_intensity: Math.random() * 0.6 + 0.3 },
      { id: 600+year, lat: 12.9716, lng: 77.5946, year: year, region: "Bengaluru, India", bloom_intensity: Math.random() * 0.5 + 0.4 },
  ])
];

// Mock data for the Trend Analytics Dashboard
export const MOCK_GLOBAL_TREND = MOCK_YEARS.map(year => ({
  year: year.toString(),
  intensity: 45 + (year - 2010) * 1.5 + (Math.random() - 0.5) * 5,
}));

export const MOCK_REGIONAL_SHIFT = [
  { region: "Japan", historical: 101, current: 90 },
  { region: "W. Europe", historical: 115, current: 108 },
  { region: "NE USA", historical: 124, current: 116 },
  { region: "PNW USA", historical: 110, current: 105 },
  { region: "India", historical: 85, current: 78 },
];

export const MOCK_CLIMATE_PREDICTION = [
    { year: '2025', temperature: 1.6, intensity: 68 },
    { year: '2030', temperature: 1.9, intensity: 72 },
    { year: '2035', temperature: 2.2, intensity: 75 },
    { year: '2040', temperature: 2.5, intensity: 78 },
    { year: '2045', temperature: 2.8, intensity: 80 },
    { year: '2050', temperature: 3.1, intensity: 81 },
];

export const MOCK_ANOMALY_DATA = [
  { date: '2023-04-10', region: 'Kyoto, Japan', 'Actual Bloom Day': 85, 'Predicted Bloom Day': 95, anomaly: -10 },
  { date: '2023-05-15', region: 'Lisse, Netherlands', 'Actual Bloom Day': 135, 'Predicted Bloom Day': 132, anomaly: 3 },
  { date: '2023-08-20', region: 'Western Australia', 'Actual Bloom Day': 232, 'Predicted Bloom Day': 240, anomaly: -8 },
  { date: '2024-03-28', region: 'California, USA', 'Actual Bloom Day': 87, 'Predicted Bloom Day': 88, anomaly: -1 },
  { date: '2024-07-15', region: 'Valley of Flowers, India', 'Actual Bloom Day': 196, 'Predicted Bloom Day': 205, anomaly: -9 },
  { date: '2024-03-15', region: 'Bengaluru, India', 'Actual Bloom Day': 74, 'Predicted Bloom Day': 82, anomaly: -8 },
];
