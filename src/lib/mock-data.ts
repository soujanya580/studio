

// Mock data to simulate preprocessed satellite information.
// In a real application, this would come from a backend that processes NASA MODIS NDVI data.

export type Location = {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
}

export const MOCK_YEARS = Array.from({ length: 15 }, (_, i) => 2010 + i);

export const locationsData = {
  countries: [
    {
      id: 'india', name: 'India', lat: 20.5937, lng: 78.9629, zoom: 4,
      states: [
        { 
          id: 'karnataka', name: 'Karnataka', lat: 15.3173, lng: 75.7139,
          flowers: [
            { name: 'jasmine', bloomingSeason: { start: 75, end: 304 }, description: 'Fragrant jasmine flowers of the Mysore region.' },
            { name: 'lotus', bloomingSeason: { start: 180, end: 280 }, description: 'Sacred lotus blooming in lakes.' },
            { name: 'orchid', bloomingSeason: { start: 150, end: 250 }, description: 'Exotic orchids of the Western Ghats.' },
          ]
        },
        { 
          id: 'bengaluru', name: 'Bengaluru', lat: 12.9716, lng: 77.5946,
          flowers: [
            { name: 'jacaranda', bloomingSeason: { start: 60, end: 150 }, description: 'Vibrant Jacaranda blooms, known as "Neel Gulmohar".' },
            { name: 'bougainvillea', bloomingSeason: 'Year-round', description: 'Colorful bougainvillea covering walls and gates.' },
            { name: 'plumeria', bloomingSeason: { start: 90, end: 300 }, description: 'Frangipani (Plumeria) trees with fragrant flowers.' },
          ]
        },
        { 
          id: 'kashmir', name: 'Kashmir', lat: 34.0837, lng: 74.7973,
          flowers: [
            { name: 'rose', bloomingSeason: { start: 121, end: 212 }, description: 'Roses in the valleys of Kashmir.' },
            { name: 'tulip', bloomingSeason: { start: 91, end: 120 }, description: 'Asia\'s largest tulip garden in Srinagar.' },
            { name: 'saffron', bloomingSeason: { start: 288, end: 304 }, description: 'Famous saffron fields of Pampore.' },
          ]
        },
        { 
          id: 'kerala', name: 'Kerala', lat: 10.8505, lng: 76.2711,
          flowers: [
            { name: 'lotus', bloomingSeason: 'Year-round', description: 'Lotus flowers in Kerala\'s backwaters.' },
            { name: 'marigold', bloomingSeason: { start: 240, end: 330 }, description: 'Fields of marigolds during Onam festival.' },
            { name: 'hibiscus', bloomingSeason: 'Year-round', description: 'Common hibiscus flowers in household gardens.' },
          ]
        },
        { 
          id: 'maharashtra', name: 'Maharashtra', lat: 19.7515, lng: 75.7139,
          flowers: [
            { name: 'marigold', bloomingSeason: { start: 274, end: 365 }, description: 'Bright marigolds are culturally significant and bloom in winter.' },
            { name: 'flame-of-the-forest', bloomingSeason: { start: 60, end: 120 }, description: 'The striking red flowers of the Palash tree.' },
          ]
        },
        { 
          id: 'west-bengal', name: 'West Bengal', lat: 22.5726, lng: 88.3639,
          flowers: [
            { name: 'champa', bloomingSeason: { start: 152, end: 243 }, description: 'The intensely fragrant Champa (Plumeria) flowers.' },
            { name: 'night-flowering-jasmine', bloomingSeason: { start: 258, end: 334 }, description: 'Shiuli flowers, a symbol of autumn festival.' },
          ]
        },
      ]
    },
    {
      id: 'japan', name: 'Japan', lat: 36.2048, lng: 138.2529, zoom: 5,
      states: [
        { 
          id: 'tokyo', name: 'Tokyo', lat: 35.6762, lng: 139.6503,
          flowers: [
            { name: 'cherry', bloomingSeason: { start: 75, end: 105 }, description: 'Cherry blossoms (Sakura) in Tokyo parks.' },
            { name: 'azalea', bloomingSeason: { start: 105, end: 135 }, description: 'Vibrant azaleas at Nezu Shrine.' },
            { name: 'iris', bloomingSeason: { start: 152, end: 181 }, description: 'Japanese irises at Meiji Jingu.' },
          ]
        },
        { 
          id: 'kyoto', name: 'Kyoto', lat: 35.0116, lng: 135.7681,
          flowers: [
            { name: 'cherry', bloomingSeason: { start: 80, end: 100 }, description: 'Sakura at historic temples.' },
            { name: 'peony', bloomingSeason: { start: 121, end: 151 }, description: 'Peonies in temple gardens.' },
            { name: 'lotus', bloomingSeason: { start: 196, end: 227 }, description: 'Lotus ponds in full bloom.' },
          ]
        },
      ]
    },
    {
      id: 'netherlands', name: 'Netherlands', lat: 52.1326, lng: 5.2913, zoom: 7,
      states: [
        { 
          id: 'amsterdam', name: 'Amsterdam', lat: 52.3676, lng: 4.9041,
          flowers: [
            { name: 'tulip', bloomingSeason: { start: 91, end: 135 }, description: 'Vibrant tulip fields near Amsterdam.' },
            { name: 'daffodil', bloomingSeason: { start: 75, end: 105 }, description: 'Early spring daffodils.' },
            { name: 'hyacinth', bloomingSeason: { start: 91, end: 120 }, description: 'Fragrant hyacinths in Keukenhof.' },
          ]
        },
      ]
    },
    {
      id: 'usa', name: 'United States', lat: 37.0902, lng: -95.7129, zoom: 4,
      states: [
        { 
          id: 'california', name: 'California', lat: 36.7783, lng: -119.4179,
          flowers: [
            { name: 'sunflower', bloomingSeason: { start: 182, end: 243 }, description: 'Sunflower fields of California.' },
            { name: 'poppy', bloomingSeason: { start: 75, end: 135 }, description: 'California poppies during the superbloom.' },
            { name: 'jacaranda', bloomingSeason: { start: 135, end: 181 }, description: 'Jacaranda trees in Southern California.' },
          ]
        },
        { 
          id: 'hawaii', name: 'Hawaii', lat: 19.8968, lng: -155.5828,
          flowers: [
            { name: 'hibiscus', bloomingSeason: 'Year-round', description: 'Year-round hibiscus blooms.' },
            { name: 'plumeria', bloomingSeason: 'Year-round', description: 'Fragrant Plumeria used in leis.' },
            { name: 'orchid', bloomingSeason: 'Year-round', description: 'A wide variety of orchids bloom all year.' },
          ]
        },
      ]
    },
    {
      id: 'brazil', name: 'Brazil', lat: -14.235, lng: -51.9253, zoom: 4,
      states: [
        { 
          id: 'amazonas', name: 'Amazonas', lat: -3.4168, lng: -65.8561,
          flowers: [
            { name: 'lily', bloomingSeason: 'Year-round', description: 'Giant water lilies (Victoria amazonica) in the Amazon River.' },
            { name: 'orchid', bloomingSeason: 'Year-round', description: 'Countless species of wild orchids.' },
          ]
        },
      ]
    },
    {
      id: 'south-africa', name: 'South Africa', lat: -30.5595, lng: 22.9375, zoom: 5,
      states: [
        { 
          id: 'cape-town', name: 'Cape Town', lat: -33.9249, lng: 18.4241,
          flowers: [
            { name: 'fynbos', bloomingSeason: { start: 227, end: 300 }, description: 'The diverse and unique fynbos biome of the Western Cape.' },
            { name: 'protea', bloomingSeason: { start: 136, end: 273 }, description: 'The King Protea, South Africa\'s national flower.' },
          ]
        },
      ]
    },
    {
      id: 'australia', name: 'Australia', lat: -25.2744, lng: 133.7751, zoom: 4,
      states: [
        { 
          id: 'western-australia', name: 'Western Australia', lat: -31.9505, lng: 115.8605,
          flowers: [
            { name: 'sunflower', bloomingSeason: { start: 244, end: 334 }, description: 'Famous wildflower carpets of Western Australia.' },
            { name: 'kangaroo-paw', bloomingSeason: { start: 258, end: 345 }, description: 'Unique Kangaroo Paw flowers.' },
          ]
        },
      ]
    },
    {
      id: 'france', name: 'France', lat: 46.2276, lng: 2.2137, zoom: 5,
      states: [
        { 
          id: 'provence', name: 'Provence', lat: 43.9352, lng: 5.4676,
          flowers: [
            { name: 'lavender', bloomingSeason: { start: 166, end: 227 }, description: 'Iconic lavender fields of Provence.' },
            { name: 'sunflower', bloomingSeason: { start: 181, end: 243 }, description: 'Sunflowers turning their heads to the sun.' },
          ]
        },
      ]
    },
    {
      id: 'china', name: 'China', lat: 35.8617, lng: 104.1954, zoom: 4,
      states: [
        { 
          id: 'luoyang', name: 'Luoyang', lat: 34.6134, lng: 112.4536,
          flowers: [
            { name: 'peony', bloomingSeason: { start: 100, end: 130 }, description: 'Luoyang is famous as the "City of Peonies".' },
            { name: 'lotus', bloomingSeason: { start: 152, end: 243 }, description: 'Lotus flowers in summer ponds.' },
          ]
        },
      ]
    }
  ]
};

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
