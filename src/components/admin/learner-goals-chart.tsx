import { PieChartCard } from "@/components/charts/pie-chart-card";
import { learnerGoalsData } from "@/lib/mock-data";

export function LearnerGoalsChart() {
  return <PieChartCard title="Learner Goals" description="Why learners are joining the platform." data={learnerGoalsData} />;
}
