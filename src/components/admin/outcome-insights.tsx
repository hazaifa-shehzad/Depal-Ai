import { AreaChartCard } from "@/components/charts/area-chart-card";
import { outcomeData } from "@/lib/mock-data";

export function OutcomeInsights() {
  return (
    <AreaChartCard
      title="Outcome Insights"
      description="Completion outcomes compared with career-readiness signals."
      data={outcomeData}
      primaryLabel="Completion"
      secondaryLabel="Career Readiness"
    />
  );
}
