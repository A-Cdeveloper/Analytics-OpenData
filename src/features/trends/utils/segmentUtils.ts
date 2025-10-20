import type { StatisticsData } from "@/types";

/**
 * Type definition for a 5-year segment
 * @typedef {Object} FiveYearSegment
 * @property {number} startYear - Starting year of the segment
 * @property {number} endYear - Ending year of the segment
 * @property {string} period - Formatted period string (e.g., "2006-2010")
 */
export interface FiveYearSegment {
  startYear: number;
  endYear: number;
  period: string;
}

/**
 * Utility function to create 5-year segments from a list of years
 *
 * @param {number[]} years - Array of years to segment
 * @returns {FiveYearSegment[]} Array of 5-year segments
 * @example
 * ```tsx
 * const years = [2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015];
 * const segments = createFiveYearSegments(years);
 * // Returns: [{ startYear: 2006, endYear: 2010, period: "2006-2010" }, ...]
 * ```
 */
export const createFiveYearSegments = (years: number[]): FiveYearSegment[] => {
  const sortedYears = [...years].sort((a, b) => a - b);
  const segments: FiveYearSegment[] = [];
  let currentSegmentStartYear = sortedYears[0];

  for (let i = 0; i < sortedYears.length; i++) {
    const currentYear = sortedYears[i];
    const nextYear = sortedYears[i + 1];

    // If it's the last year in the data or the end of a 5-year block
    if (
      i === sortedYears.length - 1 ||
      currentYear - currentSegmentStartYear >= 4 ||
      (nextYear && nextYear - currentYear > 1) // Handle gaps in years
    ) {
      const segmentEndYear = currentYear;
      const period = `${currentSegmentStartYear}-${segmentEndYear}`;

      segments.push({
        startYear: currentSegmentStartYear,
        endYear: segmentEndYear,
        period,
      });

      // Start new segment from the next year
      if (nextYear) {
        currentSegmentStartYear = nextYear;
      }
    }
  }

  return segments;
};

/**
 * Utility function to extract unique years from device data
 *
 * @param {StatisticsData[]} data - Array of device statistics
 * @returns {number[]} Array of unique years sorted ascending
 * @example
 * ```tsx
 * const years = extractYears(deviceData);
 * // Returns: [2006, 2007, 2008, ...]
 * ```
 */
export const extractYears = (data: StatisticsData[]): number[] => {
  return Array.from(new Set(data.map((item) => parseInt(item.god))));
};
