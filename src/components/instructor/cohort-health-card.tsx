import { FiActivity, FiAlertTriangle, FiCheckCircle } from "react-icons/fi";
import { MetricCard } from "@/components/shared/metric-card";
import { instructorMetrics } from "@/lib/mock-data";

export function CohortHealthCard() {
  const icons = [<FiActivity key="activity" />, <FiAlertTriangle key="alert" />, <FiCheckCircle key="check" />];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {instructorMetrics.map((metric, index) => (
        <MetricCard key={metric.label} {...metric} icon={icons[index]} />
      ))}
    </div>
  );
}
