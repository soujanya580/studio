// Mock data to simulate preprocessed satellite information.
// In a real application, this would come from a backend that processes NASA MODIS NDVI data.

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

  // Generic data points for other years
  ...MOCK_YEARS.flatMap(year => [
      { id: 100+year, lat: 40.7128, lng: -74.0060, year, region: "North America East", bloom_intensity: Math.random() * 0.4 + 0.3 },
      { id: 200+year, lat: 51.5074, lng: -0.1278, year, region: "Western Europe", bloom_intensity: Math.random() * 0.3 + 0.5 },
      { id: 300+year, lat: -25.2744, lng: 133.7751, year, region: "Australia Central", bloom_intensity: Math.random() * 0.2 + 0.1 },
      { id: 400+year, lat: 20.5937, lng: 78.9629, year, region: "India", bloom_intensity: Math.random() * 0.5 + 0.4 },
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
];
