# Fertilizer Supply Chain Dashboard

## Project Overview

This React-based dashboard visualizes fertilizer requirements and availability data for various states across different months in India. It aims to provide supply chain stakeholders with clear insights into fertilizer distribution, demand, and shortages to optimize planning and logistics.

## Features

- **Interactive Bar Chart:** Displays fertilizer availability and requirements, filtered dynamically by state and month.
- **Detailed Data Table:** Tabular view with sorting, filtering, and pagination of full dataset entries using Ag-Grid.
- **Top Fertilizer Insights:** Highlights the top 5 fertilizers with the highest demand and the top 5 with the least availability.
- **Responsive Design:** Works well on desktop and mobile devices, ensuring accessibility across platforms.

## Tech Stack

- React.js for UI development.
- Recharts for data visualization.
- Ag-Grid for advanced data table representation.
- CSS Flexbox and Grid for responsive styling.

## Setup Instructions

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Start the development server with `npm start`.
4. Access the dashboard at `http://localhost:3000/dashboard`.

## Folder Organization

- `/src/Components`: Reusable UI components such as charts and lists.
- `/src/Pages/Dashboard`: The main dashboard page integrating all features.
- `/src/result.js`: Contains the fertilizer data used throughout the app.

## Usage

- Use dropdown filters on the bar chart to select specific states and months.
- Explore sortable and filterable data tables for detailed data inspection.
- Analyze the insights section for quick reference to critical fertilizers.

## Future Enhancements

- Export reports as CSV or PDF.
- Add user authentication and role-based access.
- Integrate real-time data with backend API.
- Implement advanced predictive analytics for fertilizer demand forecasting.


