import DeviceByYearChart from "./DeviceByYearChart";
import DeviceFiveYearSegmentsChart from "./DeviceFiveYearSegmentsChart";

/**
 * Main devices data dashboard component
 *
 * Renders both line chart (yearly trends) and bar chart (5-year segments)
 * side by side for comprehensive device usage analysis.
 *
 * Features:
 * - Responsive grid layout
 * - Two complementary chart visualizations
 * - Professional spacing and padding
 * - Mobile-friendly design
 *
 * @returns {JSX.Element} Rendered devices dashboard
 *
 * @example
 * ```tsx
 * <DevicesData />
 * ```
 */
const DevicesData = () => {
  return (
    <>
      <div className="flex flex-wrap">
        <div className="my-4 w-full lg:w-1/2 p-3">
          <DeviceByYearChart showToggle={true} showLegend={true} />
        </div>
        <div className="my-4 w-full lg:w-1/2 p-3">
          <DeviceFiveYearSegmentsChart />
        </div>
      </div>
    </>
  );
};

export default DevicesData;
