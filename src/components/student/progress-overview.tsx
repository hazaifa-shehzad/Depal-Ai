import { FiBookOpen, FiTarget, FiTrendingUp } from "react-icons/fi";
import { MetricCard } from "@/components/shared/metric-card";
import { AreaChartCard } from "@/components/charts/area-chart-card";
import { progressData } from "@/lib/mock-data";

export function ProgressOverview() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Learning Progress" value={68} suffix="%" trend={12} helper="this month" icon={<FiTrendingUp />} />
        <MetricCard label="Modules Completed" value={9} trend={3} helper="of 14 assigned" icon={<FiBookOpen />} />
        <MetricCard label="Goal Match" value={84} suffix="%" trend={8} helper="AI confidence" icon={<FiTarget />} />
      </div>
      <AreaChartCard title="Weekly Learning Momentum" description="Progress compared with previous baseline." data={progressData} />
    </div>
  );
}
