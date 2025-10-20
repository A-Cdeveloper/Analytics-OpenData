import { DEVICE_NAMES } from "@/types";
import type { LineConfig } from "@/components/charts/linechart/index";
import type { BarConfig } from "@/components/charts/barchart/index";

// Shared colors for all charts
export const chartColors = [
  "#3b82f6", // Blue
  "#10b981", // Green
  "#f59e0b", // Yellow
  "#ef4444", // Red
  "#8b5cf6", // Purple
] as const;

// Device names from API
export const deviceNames = Object.keys(DEVICE_NAMES) as Array<
  keyof typeof DEVICE_NAMES
>;

// Chart configuration factory
export const createChartConfig = (type: "line" | "bar") => {
  const deviceNamesList = [
    "TV",
    "Mobilni telefon",
    "Personalni računar (PC)",
    "Kablovska TV",
    "Laptop",
  ];

  return deviceNamesList.map((name, index) => ({
    key: `${name.toLowerCase().replace(/\s+/g, "-")}-${type}`,
    dataKey: name,
    color: chartColors[index],
    name,
  }));
};

// Pre-built configurations
export const deviceConfig: LineConfig[] = createChartConfig(
  "line"
) as LineConfig[];
export const barConfig: BarConfig[] = createChartConfig("bar") as BarConfig[];

// Chart theme configuration for shadcn/ui
export const chartThemeConfig = {
  TV: { label: "TV", color: chartColors[0] },
  "Mobilni telefon": { label: "Mobilni telefon", color: chartColors[1] },
  "Personalni računar (PC)": { label: "PC", color: chartColors[2] },
  "Kablovska TV": { label: "Kablovska TV", color: chartColors[3] },
  Laptop: { label: "Laptop", color: chartColors[4] },
};
