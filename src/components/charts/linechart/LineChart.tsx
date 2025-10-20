import { memo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

/**
 * Interface for line chart data points
 * @interface LineData
 * @property {string | number | null} [key] - Dynamic property for data values
 */
export interface LineData {
  [key: string]: string | number | null;
}

/**
 * Configuration interface for individual chart lines
 * @interface LineConfig
 * @property {string} key - Unique identifier for the line
 * @property {string} dataKey - Property name in data object
 * @property {string} color - Hex color code for the line
 * @property {string} name - Display name for the line
 */
export interface LineConfig {
  key: string;
  dataKey: string;
  color: string;
  name: string;
}

/**
 * Props interface for LineChart component
 * @interface LineChartProps
 * @property {LineData[]} data - Array of data points for the chart
 * @property {LineConfig[]} lines - Configuration for each line in the chart
 * @property {string[]} activeLines - Array of active line dataKeys to display
 * @property {string} [height="h-[300px]"] - Tailwind CSS height class
 * @property {string} [xAxisKey="year"] - Property name for X-axis data
 * @property {(value: number) => string} [yAxisFormatter] - Function to format Y-axis values
 * @property {(value: string) => string} [xAxisFormatter] - Function to format X-axis values
 * @property {boolean} [showVerticalGrid=true] - Whether to show vertical grid lines
 * @property {Object} [margin] - Chart margins configuration
 */
interface LineChartProps {
  data: LineData[];
  lines: LineConfig[];
  activeLines: string[];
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
}

/**
 * Reusable LineChart component built on Recharts with shadcn/ui theming
 *
 * Features:
 * - Responsive design with Tailwind CSS
 * - Customizable axes formatting
 * - Configurable grid lines
 * - Theme-aware styling via ChartContainer
 * - Performance optimized with React.memo
 *
 * @param {LineChartProps} props - Component props
 * @returns {JSX.Element} Rendered line chart component
 *
 * @example
 * ```tsx
 * <LineChart
 *   data={chartData}
 *   lines={deviceConfig}
 *   activeLines={['TV', 'Mobilni telefon']}
 *   height="h-[400px]"
 *   yAxisFormatter={(value) => `${value}%`}
 * />
 * ```
 */
const LineChart = memo(function LineChart({
  data,
  lines,
  activeLines,
  height = "h-[300px]",
  xAxisKey = "year",
  yAxisFormatter = (value) => `${value}%`,
  xAxisFormatter = (value) => value.toString(),
  showVerticalGrid = true,
  margin = {
    left: -15,
    right: 20,
    top: 20,
    bottom: 60,
  },
}: LineChartProps) {
  return (
    <ChartContainer config={{}} className={`${height} w-full max-w-full`}>
      <RechartsLineChart
        key="line-chart"
        accessibilityLayer
        data={data}
        margin={margin}
      >
        <CartesianGrid vertical={showVerticalGrid} />
        <XAxis
          dataKey={xAxisKey}
          tickLine={false}
          axisLine={false}
          tickMargin={18}
          tickFormatter={xAxisFormatter}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={yAxisFormatter}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        {lines.map(({ key, dataKey, color }) => (
          <Line
            key={key}
            dataKey={dataKey}
            type="monotone"
            stroke={color}
            strokeWidth={2}
            dot={false}
            hide={!activeLines.includes(dataKey)}
          />
        ))}
      </RechartsLineChart>
    </ChartContainer>
  );
});

export default LineChart;
