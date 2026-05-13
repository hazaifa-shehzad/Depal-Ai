import { Badge } from "@/components/ui/badge";
import type { CompletionStatus } from "@/types/lms";

const config: Record<CompletionStatus, { label: string; variant: "default" | "success" | "warning" }> = {
  "not-started": { label: "Not started", variant: "default" },
  "in-progress": { label: "In progress", variant: "warning" },
  completed: { label: "Completed", variant: "success" },
};

export function StatusBadge({ status }: { status: CompletionStatus }) {
  return <Badge variant={config[status].variant}>{config[status].label}</Badge>;
}
