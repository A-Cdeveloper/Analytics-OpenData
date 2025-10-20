import DevicesData from "@/features/trends/components/DevicesData";
import GrowthRateTable from "@/features/trends/components/GrowthRateTable";

const TrendsPage = () => {
  return (
    <>
      <h1 className="text-3xl font-bold">Devices Trends Overview</h1>
      <DevicesData />

      <div className="mt-8">
        <GrowthRateTable
          title="Device Growth Rate Analysis"
          description="Growth rates for devices over 5-year periods (%)"
        />
      </div>
    </>
  );
};

export default TrendsPage;
