"use client";

import type { ReactNode } from "react";
import { FiCalendar, FiTarget, FiTrendingDown } from "react-icons/fi";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/shared/risk-badge";
import type { LearnerRisk } from "@/types/lms";

interface LearnerDetailDrawerProps {
  learner?: LearnerRisk | null;
  open: boolean;
  onClose: () => void;
}

export function LearnerDetailDrawer({ learner, open, onClose }: LearnerDetailDrawerProps) {
  return (
    <Drawer open={open} onClose={onClose} title={learner?.name ?? "Learner details"} description={learner?.program} width="md">
      {learner ? (
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
            <span className="text-sm font-semibold text-slate-500">Risk level</span>
            <RiskBadge risk={learner.risk} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoCard icon={<FiTarget />} label="Progress" value={`${learner.progress}%`} />
            <InfoCard icon={<FiTrendingDown />} label="Weak topic" value={learner.weakTopic} />
            <InfoCard icon={<FiCalendar />} label="Last active" value={learner.lastActive} />
          </div>
          <div className="rounded-2xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-950">Recommended intervention</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{learner.recommendedAction}</p>
            <div className="mt-4 flex gap-3">
              <Button>Send intervention</Button>
              <Button variant="secondary">Create note</Button>
            </div>
          </div>
        </div>
      ) : null}
    </Drawer>
  );
}

function InfoCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-4">
      <div className="text-xl text-slate-500">{icon}</div>
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-1 font-bold text-slate-950">{value}</p>
    </div>
  );
}
