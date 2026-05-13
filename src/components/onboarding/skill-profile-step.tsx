"use client";

import { skillProfile } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";

export function SkillProfileStep() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {skillProfile.map((item) => (
        <Card key={item.skill}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-bold text-slate-950">{item.skill}</p>
              <p className="text-sm font-semibold text-slate-500">{item.current}% / {item.target}%</p>
            </div>
            <div className="mt-4 h-2 rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-slate-950" style={{ width: `${item.current}%` }} />
            </div>
            <p className="mt-3 text-sm text-slate-500">Target mastery: {item.target}%</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
