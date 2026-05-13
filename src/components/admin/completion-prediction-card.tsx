import { FiCpu, FiTrendingUp } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CompletionPredictionCard() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-xl text-blue-600"><FiCpu /></span>
          <div>
            <CardTitle>Completion Prediction</CardTitle>
            <CardDescription>AI forecast based on engagement, assessments, and intervention history.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl bg-slate-950 p-5 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-300">Predicted completion</p>
              <p className="mt-2 text-4xl font-black">81%</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-emerald-300">
              <FiTrendingUp /> +9%
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-300">Increasing instructor interventions in weak-topic cohorts can improve this forecast further.</p>
        </div>
        <Button className="mt-5" variant="secondary">View forecast details</Button>
      </CardContent>
    </Card>
  );
}
