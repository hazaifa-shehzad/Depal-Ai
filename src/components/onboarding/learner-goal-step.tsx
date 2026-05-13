"use client";

import { FiCheck } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { learnerGoals } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface LearnerGoalStepProps {
  selectedGoal?: string;
  onSelect: (goalId: string) => void;
}

export function LearnerGoalStep({ selectedGoal, onSelect }: LearnerGoalStepProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {learnerGoals.map((goal) => {
        const selected = selectedGoal === goal.id;
        return (
          <button key={goal.id} type="button" onClick={() => onSelect(goal.id)} className="text-left">
            <Card className={cn("h-full transition hover:-translate-y-0.5 hover:shadow-md", selected && "border-slate-950 ring-2 ring-slate-950/10")}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-slate-950">{goal.title}</h3>
                  {selected ? <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-white"><FiCheck /></span> : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">{goal.description}</p>
              </CardContent>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
