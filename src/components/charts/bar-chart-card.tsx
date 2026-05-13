"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer } from "@/components/charts/chart-container";
import type { ChartDatum } from "@/types/lms";

interface BarChartCardProps {
  title: string;
  description?: string;
  data: ChartDatum[];
  valueLabel?: string;
}

export function BarChartCard({ title, description, data, valueLabel = "Value" }: BarChartCardProps) {
  return (
    <ChartContainer title={title} description={description}>
      <BarChart data={data} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} tickMargin={10} />
        <Tooltip />
        <Bar name={valueLabel} dataKey="value" fill="currentColor" radius={[10, 10, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
