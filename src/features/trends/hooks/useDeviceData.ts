import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDevices } from "../api/getDevices";
import type { StatisticsData, YearString, DeviceChartData } from "@/types";
import { barConfig } from "../constants/chartConfig";
import type { BarData } from "@/components/charts/barchart";
import { createFiveYearSegments, extractYears } from "../utils/segmentUtils";

/**
 * Type definition for device data transformation options
 * @typedef {'raw' | 'year' | 'segments'} DeviceDataTransform
 */
export type DeviceDataTransform = "raw" | "year" | "segments";

export const useDeviceData = (transform: DeviceDataTransform = "raw") => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["devices"],
    queryFn: getDevices,
  });

  const processedData = useMemo(() => {
    if (!data) {
      switch (transform) {
        case "year":
          return [];
        case "segments":
          return [];
        default:
          return [];
      }
    }

    switch (transform) {
      case "raw":
        return data;

      case "year": {
        // Group by year and transform to chart format
        const grouped = Object.groupBy(data, (item) => item.god) as Record<
          YearString,
          StatisticsData[]
        >;

        // Transform to chart data format: [{year: "2006", TV: 95.7, "Mobilni telefon": 71.2, ...}, ...]
        const chartData: DeviceChartData[] = Object.entries(grouped)
          .sort(([a], [b]) => a.localeCompare(b)) // Sort by year
          .map(([year, devices]) => {
            const dataPoint: DeviceChartData = { year };

            devices.forEach((device) => {
              dataPoint[device.nVrUredjaja] = device.vrednost;
            });

            return dataPoint;
          });

        return chartData;
      }

      case "segments": {
        // Create 5-year segments using utility function
        const years = extractYears(data);
        const segments = createFiveYearSegments(years);

        const segmentData: BarData[] = segments.map((segment) => {
          const dataPoint: BarData = { period: segment.period };

          // Get data for the last year in the segment
          const lastYearData = data.filter(
            (item) => parseInt(item.god) === segment.endYear
          );

          barConfig.forEach((device) => {
            const deviceValue = lastYearData.find(
              (item) => item.nVrUredjaja === device.name
            )?.vrednost;
            dataPoint[device.name] = deviceValue ?? 0;
          });

          return dataPoint;
        });

        return segmentData;
      }

      default:
        return data;
    }
  }, [data, transform]);

  return { data: processedData, isLoading, error };
};

/**
 * Convenience hook for backward compatibility - fetches raw device data
 * @returns {Object} Object containing raw device data, loading state, and error
 * @example
 * ```tsx
 * const { data, isLoading, error } = useDevicesByYear('raw');
 * ```
 */
export const useDevicesByYear = (groupBy?: "year" | "raw") => {
  const transform = groupBy === "year" ? "year" : "raw";
  return useDeviceData(transform);
};

/**
 * Convenience hook for backward compatibility - fetches 5-year segments data
 * @returns {Object} Object containing segment data for bar charts, loading state, and error
 * @example
 * ```tsx
 * const { data: segments, isLoading, error } = useDeviceFiveYearSegmentsChart();
 * ```
 */
export const useDeviceFiveYearSegmentsChart = () => {
  return useDeviceData("segments");
};
