import { env } from "@/lib/env";

/**
 * Gets the base URL for API calls based on environment
 *
 * @returns {string} Base API URL
 * @private
 */
export const getApiUrl = () => {
  return import.meta.env.DEV
    ? "/api" // Development - proxy
    : env.VITE_API_URL; // Production - env
};

/**
 * Builds the complete API URL for requests
 *
 * In development, uses Vite proxy to avoid CORS issues.
 * In production, uses the full external API URL.
 *
 * @param {string} endpoint - API endpoint path (e.g., "/data/...")
 * @returns {string} Complete API URL
 *
 * @example
 * ```tsx
 * const url = buildApiUrl("/data/WcfJsonRestService.Service1.svc/dataset/270101IND01/2/json");
 * // Development: "http://localhost:5173/api/data/..."
 * // Production: "https://opendata.stat.gov.rs/data/..."
 * ```
 */
export const buildApiUrl = (endpoint: string) => {
  return `${getApiUrl()}${endpoint}`;
};
