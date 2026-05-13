"use client";

import { useState } from "react";
import { FiEye } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskBadge } from "@/components/shared/risk-badge";
import { LearnerDetailDrawer } from "@/components/instructor/learner-detail-drawer";
import { atRiskLearners } from "@/lib/mock-data";
import type { LearnerRisk } from "@/types/lms";

export function AtRiskLearnersTable() {
  const [selectedLearner, setSelectedLearner] = useState<LearnerRisk | null>(null);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>At-risk Learners</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              <tr>
                <th className="px-5 py-4">Learner</th>
                <th className="px-5 py-4">Program</th>
                <th className="px-5 py-4">Progress</th>
                <th className="px-5 py-4">Risk</th>
                <th className="px-5 py-4">Weak Topic</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {atRiskLearners.map((learner) => (
                <tr key={learner.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-bold text-slate-950">{learner.name}</td>
                  <td className="px-5 py-4 text-slate-500">{learner.program}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 rounded-full bg-slate-100"><div className="h-full rounded-full bg-slate-950" style={{ width: `${learner.progress}%` }} /></div>
                      <span className="font-semibold text-slate-600">{learner.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4"><RiskBadge risk={learner.risk} /></td>
                  <td className="px-5 py-4 text-slate-600">{learner.weakTopic}</td>
                  <td className="px-5 py-4 text-right">
                    <Button variant="secondary" size="sm" onClick={() => setSelectedLearner(learner)}><FiEye /> View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
      <LearnerDetailDrawer learner={selectedLearner} open={Boolean(selectedLearner)} onClose={() => setSelectedLearner(null)} />
    </>
  );
}
