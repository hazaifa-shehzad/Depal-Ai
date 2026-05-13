import { Badge } from "@/components/ui/badge";
import type { RiskLevel } from "@/types/lms";

const config: Record<RiskLevel, { label: string; variant: "success" | "warning" | "danger" }> = {
  low: { label: "Low risk", variant: "success" },
  medium: { label: "Medium risk", variant: "warning" },
  high: { label: "High risk", variant: "danger" },
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <Badge variant={config[risk].variant}>{config[risk].label}</Badge>;
}
