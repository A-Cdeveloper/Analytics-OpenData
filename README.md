# 📊 Analytics OpenData Dashboard

A modern React-based analytics dashboard for visualizing Serbian Statistical Office device penetration data from 2006-2024.

## 🚀 Features

- **Interactive Charts**: Line charts for yearly trends and bar charts for 5-year segments
- **Device Analytics**: TV, Mobile Phone, PC, Cable TV, and Laptop penetration data
- **Multi-Page Dashboard**: Dashboard, Trends, Reports, and Settings pages
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Built-in theme switching with shadcn/ui
- **Error Handling**: Comprehensive error boundaries and loading states
- **Type Safety**: Full TypeScript implementation with strict typing
- **Performance**: React Query caching and React.memo optimization
- **Reusable Tables**: Generic DataTable built on shadcn/ui Table

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript 5.9
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Charts**: Recharts with custom components
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router 7
- **Validation**: Zod for environment variables
- **Icons**: Lucide React

## 📦 Installation

**Clone the repository**

**Install dependencies**

**Set up environment variables**

Add your API URL:

**Start development server**

**Open in browser**

## 🏗️ Project Structure

```
src/
├── components/
│   ├── charts/           # Reusable chart components
│   │   ├── linechart/   # Line chart components
│   │   ├── barchart/    # Bar chart components
│   │   ├── ChartErrorBoundary.tsx
│   │   └── ChartSkeleton.tsx
│   ├── layout/          # Layout components
│   │   ├── AppLayout.tsx
│   │   ├── Header.tsx
│   │   ├── SideBar.tsx
│   │   └── MobileMenu.tsx
│   ├── tables/          # Reusable table wrappers (DataTable)
│   └── ui/              # shadcn/ui components
├── features/
│   └── trends/         # Device analytics feature
│       ├── api/         # API functions
│       ├── components/  # Device-specific components
│       ├── constants/   # Chart configurations
│       └── hooks/       # Custom hooks
├── lib/                 # Utility functions
├── pages/               # Page components
│   ├── HomePage.tsx     # Dashboard overview
│   ├── DevicesPage.tsx  # Device trends analysis
│   ├── ReportsPage.tsx  # Reports generation
│   ├── SettingsPage.tsx # App settings
│   └── NotFound.tsx     # 404 page
├── providers/           # React providers
│   └── routes/         # Routing configuration
└── types/               # TypeScript definitions
```

## 📊 Chart Components

### LineChart

```
<LineChart
  data={chartData}
  lines={deviceConfig}
  activeLines={["TV", "Mobilni telefon"]}
  height="h-[400px]"
  yAxisFormatter={(value) => `${value}%`}
/>
```

### BarChart

```
<BarChart
  data={segmentData}
  bars={barConfig}
  activeBars={["TV", "Mobilni telefon"]}
  height="h-[400px]"
  yAxisDomain={[0, 100]}
/>
```

## 🔧 Custom Hooks & Utilities

### useDeviceData

Unified hook for fetching and transforming device data:

```
// Raw data
const { data, isLoading, error } = useDeviceData("raw");

// Yearly grouped data for line charts
const { data: chartData } = useDeviceData("year");

// 5-year segments for bar charts
const { data: segments } = useDeviceData("segments");
```

### useDeviceGrowthRate

Computes growth rates per device for 5-year periods:

```
const { data: growthRates } = useDeviceGrowthRate();
// [{ period: "2006-2010", growthRates: { TV: 12.3, "Mobilni telefon": 8.1, ... } }]
```

### segmentUtils

```
createFiveYearSegments(years: number[]): { startYear, endYear, period }[]
extractYears(data): number[]
```

## 🎨 Theming

The project uses shadcn/ui with CSS variables for theming:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 98%;
  /* ... more variables */
}
```

## 📱 Navigation & Pages

- **Dashboard** (`/`) - Coming Soon (minimal card with icon)
- **Devices** (`/devices`) - Device analytics and charts
- **Reports** (`/reports`) - Coming Soon (minimal card with icon)
- **Settings** (`/settings`) - Coming Soon (minimal card with icon)

## 📱 Responsive Design

- **Mobile**: Single column layout with collapsible sidebar
- **Tablet**: Two-column chart layout
- **Desktop**: Full dashboard with fixed sidebar

## 🚀 Performance Optimizations

- **React Query**: Intelligent caching and background updates
- **React.memo**: Prevents unnecessary re-renders
- **Code Splitting**: Lazy loading of route components
- **Bundle Optimization**: Vite's built-in optimizations

## 🧪 Development

### Available Scripts

```
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Quality

- **ESLint**: Configured with TypeScript and React rules
- **TypeScript**: Strict mode enabled
- **Prettier**: Code formatting (if configured)

## 📈 Data Source

Data is fetched from the Serbian Statistical Office Open Data API:

- **Endpoint**: `/data/WcfJsonRestService.Service1.svc/dataset/270101IND01/2/json`
- **Period**: 2006-2024
- **Devices**: TV, Mobile Phone, PC, Cable TV, Laptop
- **Format**: JSON with device penetration percentages

## 🔒 Environment Variables

| Variable       | Description          | Required |
| -------------- | -------------------- | -------- |
| `VITE_API_URL` | Base URL for the API | Yes      |

## 🤝 Contributing

1.  Fork the repository
2.  Create a feature branch (`git checkout -b feature/amazing-feature`)
3.  Commit your changes (`git commit -m 'Add amazing feature'`)
4.  Push to the branch (`git push origin feature/amazing-feature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Serbian Statistical Office](https://www.stat.gov.rs/) for providing open data
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Recharts](https://recharts.org/) for chart functionality
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📞 Support

If you have any questions or need help, please open an issue or contact the maintainers.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**

```
http://localhost:5173
```

```
npm run dev
```

```
VITE_API_URL=https://opendata.stat.gov.rs
```

```
cp .env.example .env.development
```

```
npm install
```

```
git clone <repository-url>
cd 00_analitics_opendata
```
