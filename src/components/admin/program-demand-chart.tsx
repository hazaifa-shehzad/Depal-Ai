import { BarChartCard } from "@/components/charts/bar-chart-card";
import { programDemand } from "@/lib/mock-data";

export function ProgramDemandChart() {
  return <BarChartCard title="Program Demand" description="Demand distribution across atomcamp learning categories." data={programDemand} valueLabel="Demand" />;
}
