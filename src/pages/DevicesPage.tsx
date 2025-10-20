import { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import DevicesData from "@/features/trends/components/DevicesData";
const GrowthRateTable = lazy(
  () => import("@/features/trends/components/GrowthRateTable")
);

const TrendsPage = () => {
  return (
    <>
      <h1 className="text-3xl font-bold">Devices Trends Overview</h1>
      <DevicesData />

      <div className="mt-8">
        <Suspense fallback={<LoadingSpinner />}>
          <GrowthRateTable
            title="Device Growth Rate Analysis"
            description="Growth rates for devices over 5-year periods (%)"
          />
        </Suspense>
      </div>
    </>
  );
};

export default TrendsPage;
