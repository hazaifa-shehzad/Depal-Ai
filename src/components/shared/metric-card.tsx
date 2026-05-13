import type { ReactNode } from "react";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { CountUpValue } from "@/components/shared/count-up-value";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend?: number;
  helper?: string;
  icon?: ReactNode;
  className?: string;
}

export function MetricCard({ label, value, prefix, suffix, trend, helper, icon, className }: MetricCardProps) {
  const isPositive = typeof trend === "number" && trend >= 0;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <CountUpValue className="mt-2 block text-3xl font-black tracking-tight text-slate-950" value={value} prefix={prefix} suffix={suffix} />
          </div>
          {icon ? <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-700">{icon}</div> : null}
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          {typeof trend === "number" ? (
            <span className={cn("inline-flex items-center gap-1 font-bold", isPositive ? "text-emerald-600" : "text-red-600")}>
              {isPositive ? <FiArrowUpRight /> : <FiArrowDownRight />}
              {Math.abs(trend)}%
            </span>
          ) : null}
          {helper ? <span className="text-slate-500">{helper}</span> : null}
        </div>
      </CardContent>
    </Card>
  );
}
