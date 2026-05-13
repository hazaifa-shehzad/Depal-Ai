import { FiClock } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import type { LearningModule } from "@/types/lms";

export function LearningPathCard({ module }: { module: LearningModule }) {
  return (
    <Card className="transition hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={module.priority === "Core" ? "dark" : "info"}>{module.priority}</Badge>
          <Badge>{module.difficulty}</Badge>
          <StatusBadge status={module.status} />
        </div>
        <h3 className="mt-4 text-lg font-black tracking-tight text-slate-950">{module.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{module.course}</p>
        <div className="mt-5 flex items-center justify-between text-sm font-semibold text-slate-500">
          <span className="inline-flex items-center gap-2"><FiClock /> {module.estimatedHours}h</span>
          <span>{module.progress}%</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-slate-950" style={{ width: `${module.progress}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}
