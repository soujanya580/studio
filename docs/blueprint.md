# **App Name**: BloomWatch

## Core Features:

- Data Ingestion & Preprocessing: Fetch and preprocess NASA MODIS NDVI data to derive a bloom index, converting image data into a usable format for the application's tools.
- Real-time Bloom Detection: Implement a time-series analytics tool to identify and display active flowering zones across the globe using preprocessed satellite data.
- Historical Comparison: AI tool identifies shifts in flowering phenology by comparing historical bloom data and ground truth.
- Interactive Map: A live, animated global map demonstrating real-time bloom status, with flower icons blooming, enabling users to zoom, pan, and inspect flowering trends at the global or regional level.
- Timeline & Slider Tool: Drag a slider or timeline component, compare flowering activities, review and reproduce various scenarios to analyze change.
- Trend Analytics Dashboard: Users will be able to visualize the insights in data analytics dashboards.
- Open API for External Validation: Design a read-only public API to encourage quick judge verification. Also for reproducibility include a hosted, open notebook so judges can execute.

## Style Guidelines:

- Primary color: Forest green (#34A049), evoking plant life and growth.
- Background color: Light beige (#F5F5DC), providing a natural, neutral backdrop.
- Accent color: Sunset orange (#FF8C00), drawing user's eye to actionable items.
- Body font: 'PT Sans', a readable sans-serif font for a clean user experience.
- Headline font: 'Belleza' for headers
- Use clear, vector-based icons, tinted in the primary color, to represent data and functionalities. If and only if code is needed: use Source Code Pro as code font.
- Emphasize data visualization with clear separation between controls, descriptions, and the output map.
- Subtle transitions when displaying data or transitioning between bloom data views.