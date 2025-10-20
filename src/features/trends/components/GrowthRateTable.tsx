import { useMemo } from "react";
import { useDeviceGrowthRate } from "../hooks/useDeviceGrowthRate";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DataTable, { type DataTableColumn } from "@/components/tables/DataTable";
import ChartErrorBoundary from "@/components/charts/ChartErrorBoundary";
import ChartSkeleton from "@/components/charts/ChartSkeleton";
import { DEVICE_NAMES } from "@/types";

/**
 * Props for the GrowthRateTable component
 * @typedef {Object} GrowthRateTableProps
 * @property {string} [title] - Optional title for the table
 * @property {string} [description] - Optional description for the table
 */
interface GrowthRateTableProps {
  title?: string;
  description?: string;
}

/**
 * Growth Rate Table component displaying device growth rates over 5-year periods
 *
 * Shows growth rates for each device type across different 5-year periods in a table format.
 * Growth rates are calculated as percentage change from start to end of each period.
 *
 * @param {GrowthRateTableProps} props - Component props
 * @returns {JSX.Element} Growth rate table component
 * @example
 * ```tsx
 * <GrowthRateTable
 *   title="Device Growth Rates"
 *   description="5-year growth rates for all devices"
 * />
 * ```
 */
const GrowthRateTable = ({
  title = "Growth Rate Analysis",
  description = "Device growth rates over 5-year periods (%)",
}: GrowthRateTableProps) => {
  const { data: growthRates, isLoading, error } = useDeviceGrowthRate();

  // Memoized device names and table shapes (hooks must be called before any early returns)
  const deviceNames = useMemo(() => Object.keys(DEVICE_NAMES), []);

  // Build DataTable columns dynamically (memoized)
  type Row = Record<string, number | string> & { period: string };
  const columns: DataTableColumn<Row>[] = useMemo(
    () => [
      { key: "period", header: "Period", align: "left" },
      ...deviceNames.map<DataTableColumn<Row>>((deviceName) => ({
        key: deviceName,
        header: deviceName,
        align: "center",
        render: (row) => {
          const valueRaw = row[deviceName];
          const valueNum =
            typeof valueRaw === "number" ? valueRaw : Number(valueRaw ?? 0);
          const isPositive = valueNum > 0;
          const isNegative = valueNum < 0;
          return (
            <span
              className={
                isPositive
                  ? "text-green-600"
                  : isNegative
                  ? "text-red-600"
                  : "text-muted-foreground"
              }
            >
              {valueNum > 0 ? "+" : ""}
              {valueNum.toFixed(1)}%
            </span>
          );
        },
      })),
    ],
    [deviceNames]
  );

  const rows: Row[] = useMemo(() => {
    const source = growthRates ?? [];
    return source.map((gr) => {
      const row: Row = { period: gr.period } as Row;
      deviceNames.forEach((name) => {
        row[name] = gr.growthRates[name] ?? 0;
      });
      return row;
    });
  }, [growthRates, deviceNames]);

  if (error) {
    return (
      <ChartErrorBoundary>
        <div className="text-center text-red-500">
          Error loading growth rate data
        </div>
      </ChartErrorBoundary>
    );
  }

  if (isLoading) {
    return (
      <ChartSkeleton
        title={title}
        description={description}
        height="h-[400px]"
      />
    );
  }

  if (!growthRates || growthRates.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground">
            No growth rate data available
          </div>
        </CardContent>
      </Card>
    );
  }

  // moved hooks above early returns

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable<Row>
          columns={columns}
          data={rows}
          getRowKey={(r) => r.period}
          emptyText="No growth rate data available"
        />
      </CardContent>
    </Card>
  );
};

export default GrowthRateTable;
