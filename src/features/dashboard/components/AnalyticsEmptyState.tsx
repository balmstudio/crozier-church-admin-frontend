import noDataAnalytics from "@/assets/icons/dashboard/no-data-analytics.svg";

const AnalyticsEmptyState = () => (
  <div role="status" className="flex min-h-[118px] flex-col items-center justify-center text-center">
    <img src={noDataAnalytics} alt="" className="size-12" />
    <p className="mt-1 text-sm font-medium text-crozier-text-body">No data available</p>
    <p className="text-xs text-crozier-text-body-light">
      Analytics will appear here once there is enough activity to generate insights.
    </p>
  </div>
);

export default AnalyticsEmptyState;
