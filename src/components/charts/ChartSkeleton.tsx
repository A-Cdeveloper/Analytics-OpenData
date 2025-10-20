import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Props interface for ChartSkeleton component
 * @interface ChartSkeletonProps
 * @property {string} [title="Loading Chart"] - Title text for the skeleton
 * @property {string} [description] - Description text for the skeleton
 * @property {string} [height="h-[300px]"] - Tailwind CSS height class
 * @property {boolean} [showLegend=false] - Whether to show legend skeleton
 */
interface ChartSkeletonProps {
  title?: string;
  description?: string;
  height?: string;
  showLegend?: boolean;
}

/**
 * Professional loading skeleton component for charts
 *
 * Features:
 * - Realistic chart structure with grid lines and data bars
 * - Configurable title, description, and height
 * - Optional legend skeleton
 * - Responsive design with Tailwind CSS
 * - Smooth loading animation
 *
 * @param {ChartSkeletonProps} props - Component props
 * @returns {JSX.Element} Rendered skeleton component
 *
 * @example
 * ```tsx
 * <ChartSkeleton
 *   title="Device Usage Chart"
 *   description="Loading device statistics..."
 *   height="h-[400px]"
 *   showLegend={true}
 * />
 * ```
 */
const ChartSkeleton = ({
  title = "Loading Chart",
  description = "Please wait while data is being loaded...",
  height = "h-[300px]",
  showLegend = false,
}: ChartSkeletonProps) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className={`${height} w-full space-y-4`}>
          {/* Chart area skeleton */}
          <div className="relative h-full w-full">
            {/* Y-axis skeleton */}
            <div className="absolute left-0 top-0 h-full w-8">
              <div className="space-y-2">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-4 w-6" />
                ))}
              </div>
            </div>

            {/* Chart content skeleton */}
            <div className="ml-12 h-full">
              {/* Grid lines */}
              <div className="relative h-full">
                {[...Array(5)].map((_, i) => (
                  <Skeleton
                    key={i}
                    className="absolute w-full h-px top-1/5"
                    style={{ top: `${(i + 1) * 20}%` }}
                  />
                ))}
                {[...Array(8)].map((_, i) => (
                  <Skeleton
                    key={i}
                    className="absolute h-full w-px left-1/8"
                    style={{ left: `${(i + 1) * 12.5}%` }}
                  />
                ))}
              </div>

              {/* Data bars/lines skeleton */}
              <div className="absolute inset-0 flex items-end justify-between px-4 pb-8">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center space-y-2">
                    <Skeleton
                      className="w-8 bg-primary/20"
                      style={{ height: `${Math.random() * 60 + 20}%` }}
                    />
                    <Skeleton className="h-3 w-12" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legend skeleton */}
          {showLegend && (
            <div className="mt-4 flex justify-center">
              <div className="flex flex-wrap gap-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Skeleton className="w-3 h-3 rounded-full" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartSkeleton;
