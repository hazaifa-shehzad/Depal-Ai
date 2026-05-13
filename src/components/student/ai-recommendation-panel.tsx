import { FiCpu } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { recommendations } from "@/lib/mock-data";

export function AiRecommendationPanel() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><FiCpu /></span>
          <div>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Personalized actions generated from learner behavior.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-100 p-4">
            <h3 className="font-bold text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{item.reason}</p>
            <Button className="mt-4" variant="secondary" size="sm">{item.action}</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
