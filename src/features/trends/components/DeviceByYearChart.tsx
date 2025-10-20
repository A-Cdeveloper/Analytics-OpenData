import { useState, memo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  ChartToggle,
  ChartLegend,
  type LineData,
} from "@/components/charts/linechart";
import { deviceNames, deviceConfig } from "../constants/chartConfig";
import { useDeviceData } from "../hooks/useDeviceData";
import ChartErrorBoundary from "@/components/charts/ChartErrorBoundary";
import ChartSkeleton from "@/components/charts/ChartSkeleton";

/**
 * Props interface for DeviceByYearChart component
 * @interface DeviceByYearChartProps
 * @property {string} [title="Device Usage by Year"] - Chart title
 * @property {string} [description="2006 - 2024"] - Chart description
 * @property {boolean} [showToggle=false] - Whether to show device toggle controls
 * @property {boolean} [showLegend=false] - Whether to show chart legend
 */
interface DeviceByYearChartProps {
  title?: string;
  description?: string;
  showToggle?: boolean;
  showLegend?: boolean;
}

/**
 * Device usage line chart component showing trends over time
 *
 * Features:
 * - Interactive device toggle controls
 * - Customizable legend display
 * - Error boundary protection
 * - Professional loading skeleton
 * - Responsive design
 * - Performance optimized with React.memo
 *
 * @param {DeviceByYearChartProps} props - Component props
 * @returns {JSX.Element} Rendered device usage chart
 *
 * @example
 * ```tsx
 * <DeviceByYearChart
 *   title="Household Device Penetration"
 *   description="2006-2024 Statistics"
 *   showToggle={true}
 *   showLegend={true}
 * />
 * ```
 */
const DeviceByYearChart = memo(function DeviceByYearChart({
  title = "Device Usage by Year",
  description = "2006 - 2024",
  showToggle = false,
  showLegend = false,
}: DeviceByYearChartProps) {
  const { data: chartData, isLoading, error } = useDeviceData("year");
  const [activeDevices, setActiveDevices] = useState<string[]>(deviceNames);

  if (isLoading)
    return (
      <ChartSkeleton
        title={title}
        description={description}
        showLegend={showLegend}
      />
    );
  if (error) return <div>Error: {error.message}</div>;
  if (!Array.isArray(chartData)) return <div>No data available</div>;

  const toggleItems = deviceConfig.map(({ name, key }) => ({
    name,
    key,
  }));

  // Ako nema toggle-a, svi device-ovi su aktivni
  const finalActiveDevices = showToggle
    ? activeDevices
    : deviceConfig.map((line) => line.dataKey);

  return (
    <ChartErrorBoundary>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>
          {showToggle && (
            <ChartToggle
              activeItems={activeDevices}
              setActiveItems={setActiveDevices}
              items={toggleItems}
            />
          )}
          <LineChart
            data={chartData as LineData[]}
            lines={deviceConfig}
            activeLines={finalActiveDevices}
            height="h-[300px]"
            xAxisKey="year"
            yAxisFormatter={(value: number) => `${value}%`}
            xAxisFormatter={(value: string) => value}
            showVerticalGrid={true}
            margin={{
              left: -15,
              right: 20,
              top: 20,
              bottom: 60,
            }}
          />
          {showLegend && <ChartLegend lineConfig={deviceConfig} />}
        </CardContent>
      </Card>
    </ChartErrorBoundary>
  );
});

export default DeviceByYearChart;
