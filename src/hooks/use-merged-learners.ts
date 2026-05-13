"use client";

import { useEffect, useMemo, useState } from "react";
import { getMergedLearners, seedLearners } from "@/lib/utils/storage";
import type { StoredCohortLearner } from "@/types/ai";

interface MergedLearnersState {
  learners: StoredCohortLearner[];
  totalLearners: number;
  avgProgress: number;
  avgQuiz: number;
  avgAttendance: number;
  avgEngagement: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  isReady: boolean;
}

function roundAverage(values: number[]): number {
  if (!values.length) return 0;
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

export function useMergedLearners(): MergedLearnersState {
  const [learners, setLearners] = useState<StoredCohortLearner[]>(seedLearners);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    function syncLearners() {
      setLearners(getMergedLearners(seedLearners));
      setIsReady(true);
    }

    syncLearners();
    window.addEventListener("storage", syncLearners);

    return () => {
      window.removeEventListener("storage", syncLearners);
    };
  }, []);

  return useMemo(() => {
    const totalLearners = learners.length;
    const avgProgress = roundAverage(learners.map((learner) => learner.progress));
    const avgQuiz = roundAverage(learners.map((learner) => learner.quizAverage));
    const avgAttendance = roundAverage(learners.map((learner) => learner.attendance));
    const avgEngagement = roundAverage(learners.map((learner) => learner.engagement));
    const highRiskCount = learners.filter((learner) => learner.riskLevel === "high").length;
    const mediumRiskCount = learners.filter((learner) => learner.riskLevel === "medium").length;
    const lowRiskCount = learners.filter((learner) => learner.riskLevel === "low").length;

    return {
      learners,
      totalLearners,
      avgProgress,
      avgQuiz,
      avgAttendance,
      avgEngagement,
      highRiskCount,
      mediumRiskCount,
      lowRiskCount,
      isReady,
    };
  }, [isReady, learners]);
}
