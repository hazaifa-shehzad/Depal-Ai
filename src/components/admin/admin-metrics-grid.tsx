import { FiActivity, FiCheckCircle, FiCpu, FiUsers } from "react-icons/fi";
import { MetricCard } from "@/components/shared/metric-card";
import { adminMetrics } from "@/lib/mock-data";

export function AdminMetricsGrid() {
  const icons = [<FiUsers key="users" />, <FiCheckCircle key="check" />, <FiCpu key="cpu" />, <FiActivity key="activity" />];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {adminMetrics.map((metric, index) => (
        <MetricCard key={metric.label} {...metric} icon={icons[index]} />
      ))}
    </div>
  );
}
