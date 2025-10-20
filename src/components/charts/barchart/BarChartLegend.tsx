import { memo } from "react";
import type { BarConfig } from "./BarChart";

interface BarChartLegendProps {
  barConfig: BarConfig[];
  className?: string;
}

const BarChartLegend = memo(function BarChartLegend({
  barConfig,
  className = "",
}: BarChartLegendProps) {
  return (
    <div className={`mt-4 flex justify-center ${className}`}>
      <div className="flex flex-wrap gap-4 text-sm">
        {barConfig.map(({ name, color }) => (
          <div key={name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: color }}
            />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default BarChartLegend;
