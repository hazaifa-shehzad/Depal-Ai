"use client";

import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer } from "@/components/charts/chart-container";
import { skillGapData } from "@/lib/mock-data";

export function SkillGapChart() {
  return (
    <ChartContainer title="Skill Gap Analysis" description="Current mastery compared with target outcomes.">
      <BarChart data={skillGapData} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="skill" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} tickMargin={10} />
        <Tooltip />
        <Legend />
        <Bar dataKey="current" name="Current" fill="currentColor" radius={[8, 8, 0, 0]} />
        <Bar dataKey="target" name="Target" fill="currentColor" fillOpacity={0.3} radius={[8, 8, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
