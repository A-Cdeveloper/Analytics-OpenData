import { buildApiUrl } from "@/lib/api";
import type { StatisticsData } from "@/types";

/**
 * Fetches device statistics data from the Serbian Statistical Office API
 *
 * The API returns data about device penetration in Serbian households
 * from 2006 to 2024, including TVs, mobile phones, PCs, cable TV, and laptops.
 *
 * @returns {Promise<StatisticsData[]>} Promise resolving to array of device statistics
 * @throws {Error} When API request fails or returns invalid data
 *
 * @example
 * ```tsx
 * const devices = await getDevices();
 * console.log(devices[0]); // { id: "unique-id", god: "2006", nVrUredjaja: "TV", vrednost: 95.7, ... }
 * ```
 */
export const getDevices = async (): Promise<StatisticsData[]> => {
  const response = await fetch(
    buildApiUrl(
      "/data/WcfJsonRestService.Service1.svc/dataset/270101IND01/2/json"
    )
  );
  if (!response.ok) {
    throw new Error("Failed to fetch devices");
  }

  const data: Omit<StatisticsData, "id">[] = await response.json();

  // Add unique ID for each item
  return data.map((item) => ({
    ...item,
    id: `${item.idindikator}-${item.god}-${item.IDVrUredjaja}`,
  }));
};
