"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer } from "@/components/charts/chart-container";
import { weakTopics } from "@/lib/mock-data";

export function WeakTopicsChart() {
  return (
    <ChartContainer title="Weak Topics" description="Topics where the cohort needs extra support.">
      <BarChart data={weakTopics} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="topic" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} tickMargin={10} />
        <Tooltip />
        <Bar dataKey="mastery" name="Mastery %" fill="currentColor" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
