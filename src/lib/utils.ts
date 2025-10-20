import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function for merging CSS classes with conditional logic
 *
 * Combines clsx for conditional classes and tailwind-merge for
 * intelligent Tailwind CSS class merging and deduplication.
 *
 * @param {...ClassValue[]} inputs - CSS class values to merge
 * @returns {string} Merged CSS class string
 *
 * @example
 * ```tsx
 * cn("px-2 py-1", "px-4", { "bg-red-500": isError })
 * // Returns: "py-1 px-4 bg-red-500" (px-2 is overridden by px-4)
 * ```
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
