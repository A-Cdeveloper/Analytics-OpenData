import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDevices } from "../api/getDevices";
import { DEVICE_NAMES } from "@/types";
import { createFiveYearSegments, extractYears } from "../utils/segmentUtils";

/**
 * Type definition for growth rate data
 * @typedef {Object} GrowthRateData
 * @property {string} period - The 5-year period (e.g., "2006-2010")
 * @property {Record<string, number>} growthRates - Growth rates for each device
 */
export interface GrowthRateData {
  period: string;
  growthRates: Record<string, number>;
}

/**
 * Custom hook for calculating device growth rates over 5-year periods
 *
 * @returns {Object} Object containing growth rate data, loading state, and error
 * @example
 * ```tsx
 * const { data: growthRates, isLoading, error } = useDeviceGrowthRate();
 * // Returns: [{ period: "2006-2010", growthRates: { TV: 15.2, "Mobilni telefon": 8.7, ... } }, ...]
 * ```
 */
export const useDeviceGrowthRate = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["devices"],
    queryFn: getDevices,
  });

  const growthRateData = useMemo(() => {
    if (!data) return [];

    // Create 5-year segments using utility function
    const years = extractYears(data);
    const segments = createFiveYearSegments(years);

    const growthRates: GrowthRateData[] = segments.map((segment) => {
      // Get data for start and end years of the segment
      const startYearData = data.filter(
        (item) => parseInt(item.god) === segment.startYear
      );
      const endYearData = data.filter(
        (item) => parseInt(item.god) === segment.endYear
      );

      const growthRatesForPeriod: Record<string, number> = {};

      // Calculate growth rate for each device
      Object.entries(DEVICE_NAMES).forEach(([deviceName, deviceId]) => {
        const startValue = startYearData.find(
          (item) => item.IDVrUredjaja === deviceId
        )?.vrednost;
        const endValue = endYearData.find(
          (item) => item.IDVrUredjaja === deviceId
        )?.vrednost;

        if (startValue && endValue && startValue > 0) {
          // Growth rate formula: ((end - start) / start) * 100
          const growthRate = ((endValue - startValue) / startValue) * 100;
          growthRatesForPeriod[deviceName] = Math.round(growthRate * 100) / 100; // Round to 2 decimal places
        } else {
          growthRatesForPeriod[deviceName] = 0;
        }
      });

      return {
        period: segment.period,
        growthRates: growthRatesForPeriod,
      };
    });

    return growthRates;
  }, [data]);

  return { data: growthRateData, isLoading, error };
};
