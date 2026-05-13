import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { learningModules } from "@/lib/mock-data";

export function NextModuleCard() {
  const nextModule = learningModules.find((module) => module.status !== "completed") ?? learningModules[0];

  return (
    <Card className="bg-slate-950 text-white">
      <CardHeader className="border-slate-800">
        <Badge variant="info" className="w-fit">Recommended Next</Badge>
        <CardTitle className="text-white">{nextModule.title}</CardTitle>
        <CardDescription className="text-slate-300">{nextModule.course}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-slate-300">
          This module is selected because it closes your highest-priority skill gap and improves completion probability.
        </p>
        <Button className="mt-5 bg-white text-slate-950 hover:bg-slate-100" variant="secondary">
          Continue module <FiArrowRight />
        </Button>
      </CardContent>
    </Card>
  );
}
