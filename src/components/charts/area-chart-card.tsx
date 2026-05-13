"use client";

import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer } from "@/components/charts/chart-container";
import type { ChartDatum } from "@/types/lms";

interface AreaChartCardProps {
  title: string;
  description?: string;
  data: ChartDatum[];
  primaryLabel?: string;
  secondaryLabel?: string;
}

export function AreaChartCard({ title, description, data, primaryLabel = "Current", secondaryLabel = "Previous" }: AreaChartCardProps) {
  return (
    <ChartContainer title={title} description={description}>
      <AreaChart data={data} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
        <defs>
          <linearGradient id="primaryArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="currentColor" stopOpacity={0.25} />
            <stop offset="95%" stopColor="currentColor" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis tickLine={false} axisLine={false} tickMargin={10} />
        <Tooltip />
        <Area name={primaryLabel} type="monotone" dataKey="value" stroke="currentColor" fill="url(#primaryArea)" strokeWidth={2} />
        <Area name={secondaryLabel} type="monotone" dataKey="secondary" stroke="currentColor" fillOpacity={0} strokeDasharray="5 5" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}
