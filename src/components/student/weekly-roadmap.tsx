import { FiCheckCircle, FiCircle, FiClock } from "react-icons/fi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { roadmap } from "@/lib/mock-data";

export function WeeklyRoadmap() {
  const iconByStatus = {
    completed: <FiCheckCircle className="text-emerald-600" />,
    "in-progress": <FiClock className="text-amber-600" />,
    "not-started": <FiCircle className="text-slate-400" />,
  } as const;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Roadmap</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {roadmap.map((item) => (
          <div key={item.week} className="flex gap-4 rounded-2xl border border-slate-100 p-4">
            <div className="mt-1 text-xl">{iconByStatus[item.status]}</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{item.week}</p>
              <h3 className="mt-1 font-bold text-slate-950">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
