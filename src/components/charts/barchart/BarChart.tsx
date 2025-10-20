import { memo } from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

/**
 * Interface for bar chart data points
 * @interface BarData
 * @property {string | number | null} [key] - Dynamic property for data values
 */
export interface BarData {
  [key: string]: string | number | null;
}

/**
 * Configuration interface for individual chart bars
 * @interface BarConfig
 * @property {string} key - Unique identifier for the bar
 * @property {string} dataKey - Property name in data object
 * @property {string} color - Hex color code for the bar
 * @property {string} name - Display name for the bar
 */
export interface BarConfig {
  key: string;
  dataKey: string;
  color: string;
  name: string;
}

/**
 * Props interface for BarChart component
 * @interface BarChartProps
 * @property {BarData[]} data - Array of data points for the chart
 * @property {BarConfig[]} bars - Configuration for each bar in the chart
 * @property {string[]} activeBars - Array of active bar dataKeys to display
 * @property {string} [height="h-[300px]"] - Tailwind CSS height class
 * @property {string} [xAxisKey="period"] - Property name for X-axis data
 * @property {(value: number) => string} [yAxisFormatter] - Function to format Y-axis values
 * @property {(value: string) => string} [xAxisFormatter] - Function to format X-axis values
 * @property {boolean} [showVerticalGrid=true] - Whether to show vertical grid lines
 * @property {Object} [margin] - Chart margins configuration
 * @property {[number, number]} [yAxisDomain=[0, 100]] - Y-axis domain range
 * @property {number[]} [yAxisTicks] - Y-axis tick values
 * @property {Object} [chartConfig] - Theme configuration for shadcn/ui
 */
interface BarChartProps {
  data: BarData[];
  bars: BarConfig[];
  activeBars: string[];
  height?: string;
  xAxisKey?: string;
  yAxisFormatter?: (value: number) => string;
  xAxisFormatter?: (value: string) => string;
  showVerticalGrid?: boolean;
  margin?: {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
  };
  yAxisDomain?: [number, number];
  yAxisTicks?: number[];
  chartConfig?: Record<string, { label?: string; color?: string }>;
}

/**
 * Reusable BarChart component built on Recharts with shadcn/ui theming
 *
 * Features:
 * - Responsive design with Tailwind CSS
 * - Customizable axes formatting and domain
 * - Configurable grid lines
 * - Theme-aware styling via ChartContainer
 * - Performance optimized with React.memo
 * - Side-by-side bar rendering (not stacked)
 *
 * @param {BarChartProps} props - Component props
 * @returns {JSX.Element} Rendered bar chart component
 *
 * @example
 * ```tsx
 * <BarChart
 *   data={segmentData}
 *   bars={barConfig}
 *   activeBars={['TV', 'Mobilni telefon']}
 *   height="h-[400px]"
 *   yAxisDomain={[0, 100]}
 *   yAxisTicks={[0, 20, 40, 60, 80, 100]}
 * />
 * ```
 */
const BarChart = memo(function BarChart({
  data,
  bars,
  activeBars,
  height = "h-[300px]",
  xAxisKey = "period",
  yAxisFormatter = (value: number) => `${value}%`,
  xAxisFormatter = (value: string) => value.toString(),
  showVerticalGrid = true,
  margin = {
    top: 20,
    right: 30,
    left: 20,
    bottom: 60,
  },
  yAxisDomain = [0, 100],
  yAxisTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
  chartConfig = {},
}: BarChartProps) {
  return (
    <ChartContainer config={chartConfig} className={`${height} w-full`}>
      <RechartsBarChart data={data} margin={margin}>
        <CartesianGrid strokeDasharray="3 3" vertical={showVerticalGrid} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <XAxis
          dataKey={xAxisKey}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickMargin={18}
          tickFormatter={xAxisFormatter}
        />
        <YAxis
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          domain={yAxisDomain}
          ticks={yAxisTicks}
          tickFormatter={yAxisFormatter}
        />
        {bars.map(({ key, dataKey, color, name }) => (
          <Bar
            key={key}
            dataKey={dataKey}
            fill={color}
            name={name}
            isAnimationActive={false}
            hide={!activeBars.includes(dataKey)}
          />
        ))}
      </RechartsBarChart>
    </ChartContainer>
  );
});

export default BarChart;
