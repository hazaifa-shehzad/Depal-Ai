"use client";

import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { ChartContainer } from "@/components/charts/chart-container";
import type { ChartDatum } from "@/types/lms";

interface PieChartCardProps {
  title: string;
  description?: string;
  data: ChartDatum[];
}

const tones = ["#0f172a", "#2563eb", "#16a34a", "#f59e0b", "#dc2626"];

export function PieChartCard({ title, description, data }: PieChartCardProps) {
  return (
    <ChartContainer title={title} description={description}>
      <PieChart>
        <Tooltip />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={4}>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={entry.fill ?? tones[index % tones.length]} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
