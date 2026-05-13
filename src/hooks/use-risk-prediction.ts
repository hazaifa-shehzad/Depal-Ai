"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getRiskPrediction,
  getRiskSummary,
  predictRisk,
  type RiskPredictionPayload,
} from "@/lib/api/risk-prediction";

export const riskPredictionKeys = {
  all: ["risk-prediction"] as const,
  detail: (learnerId: string, courseId?: string) =>
    [...riskPredictionKeys.all, "detail", learnerId, courseId ?? "all"] as const,
  summary: (courseId?: string) => [...riskPredictionKeys.all, "summary", courseId ?? "all"] as const,
};

export function useRiskPrediction(params?: { learnerId?: string; courseId?: string }) {
  return useQuery({
    queryKey: riskPredictionKeys.detail(params?.learnerId ?? "unknown", params?.courseId),
    queryFn: () =>
      getRiskPrediction({ learnerId: params?.learnerId as string, courseId: params?.courseId }),
    enabled: Boolean(params?.learnerId),
  });
}

export function useRiskSummary(courseId?: string) {
  return useQuery({
    queryKey: riskPredictionKeys.summary(courseId),
    queryFn: () => getRiskSummary(courseId),
  });
}

export function usePredictRisk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RiskPredictionPayload) => predictRisk(payload),
    onSuccess: (prediction) => {
      queryClient.setQueryData(
        riskPredictionKeys.detail(prediction.learnerId, prediction.courseId),
        prediction,
      );
      queryClient.invalidateQueries({ queryKey: riskPredictionKeys.all });
    },
  });
}
