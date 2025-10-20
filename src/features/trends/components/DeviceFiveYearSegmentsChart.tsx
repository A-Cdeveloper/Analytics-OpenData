import { memo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  BarChartLegend,
  type BarData,
} from "@/components/charts/barchart";
import { useDeviceData } from "../hooks/useDeviceData";
import { barConfig, chartThemeConfig } from "../constants/chartConfig";
import ChartErrorBoundary from "@/components/charts/ChartErrorBoundary";
import ChartSkeleton from "@/components/charts/ChartSkeleton";

/**
 * Device usage bar chart component showing 5-year segments
 *
 * Features:
 * - 5-year period segmentation (2006-2011, 2011-2016, etc.)
 * - Side-by-side bar rendering for device comparison
 * - Professional loading skeleton
 * - Error boundary protection
 * - Responsive design
 * - Performance optimized with React.memo
 *
 * @returns {JSX.Element} Rendered 5-year segments bar chart
 *
 * @example
 * ```tsx
 * <DeviceFiveYearSegmentsChart />
 * ```
 */
const DeviceFiveYearSegmentsChart = memo(
  function DeviceFiveYearSegmentsChart() {
    const { data: barChartData, isLoading, error } = useDeviceData("segments");

    if (isLoading)
      return (
        <ChartSkeleton
          title="Device Usage by 5-Year Segments"
          description="Device penetration at the end of each 5-year period"
          height="h-[335px]"
          showLegend={true}
        />
      );
    if (error) return <div>Error: {error.message}</div>;
    if (!barChartData || barChartData.length === 0)
      return <div>No data available</div>;

    return (
      <ChartErrorBoundary>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Device Usage by 5-Year Segments</CardTitle>
            <CardDescription>
              Device penetration at the end of each 5-year period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={barChartData as BarData[]}
              bars={barConfig}
              activeBars={barConfig.map((bar) => bar.dataKey)}
              height="h-[335px]"
              xAxisKey="period"
              yAxisFormatter={(value: number) => `${value}%`}
              xAxisFormatter={(value: string) => value}
              showVerticalGrid={true}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 60,
              }}
              yAxisDomain={[0, 100]}
              yAxisTicks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
              chartConfig={chartThemeConfig}
            />
            <BarChartLegend barConfig={barConfig} />
          </CardContent>
        </Card>
      </ChartErrorBoundary>
    );
  }
);

export default DeviceFiveYearSegmentsChart;
