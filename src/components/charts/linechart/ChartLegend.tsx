import { memo } from "react";
import type { LineConfig } from "./LineChart";

interface ChartLegendProps {
  lineConfig: LineConfig[];
  className?: string;
}

const ChartLegend = memo(function ChartLegend({
  lineConfig,
  className = "",
}: ChartLegendProps) {
  return (
    <div className={`mt-4 flex justify-center ${className}`}>
      <div className="flex flex-wrap gap-4 text-sm">
        {lineConfig.map(({ name, color }) => (
          <div key={name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ChartLegend;
