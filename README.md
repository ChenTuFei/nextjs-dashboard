# Pet Adoption Analytics Dashboard

A modern, responsive dashboard built with Next.js for analyzing pet adoption data and trends.

## Features

- 📊 **Interactive Dashboard**: Real-time data visualization and analytics
- 🔍 **Advanced Filtering**: Filter data by pet type, age, vaccination status, and health condition
- 📈 **Multiple Views**: Overview, Adoption Rates, Trends, and Insights tabs
- 🎨 **Modern UI**: Beautiful gradient design with responsive layout
- 📱 **Mobile Friendly**: Optimized for all device sizes

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Styling**: CSS Modules
- **Charts**: Plotly.js (ready for integration)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
nextjs-dashboard/
├── pages/
│   ├── api/
│   │   ├── hello.js          # Example API endpoint
│   │   └── dashboard-data.js # Dashboard data API
│   └── index.js              # Main dashboard page
├── styles/
│   └── Dashboard.module.css  # Dashboard styles
├── public/                   # Static assets
├── package.json              # Dependencies and scripts
├── next.config.js           # Next.js configuration
├── vercel.json              # Vercel deployment config
└── README.md                # This file
```

## API Endpoints

### `/api/hello`
- **Method**: GET
- **Description**: Example API endpoint
- **Response**: JSON with greeting message and timestamp

### `/api/dashboard-data`
- **Method**: GET
- **Description**: Returns dashboard metrics and data
- **Response**: JSON with metrics, chart data, and insights

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Customization

### Adding New Charts

1. Install additional chart libraries if needed
2. Create new chart components in the appropriate tab
3. Update the API to provide chart data
4. Add new styles to the CSS module

### Modifying Data

1. Update the `/api/dashboard-data.js` file
2. Modify the data structure as needed
3. Update the frontend components to use new data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please open an issue in the GitHub repository.
