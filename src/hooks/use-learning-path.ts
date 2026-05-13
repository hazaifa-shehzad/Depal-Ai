"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  generateLearningPath,
  getLearningPath,
  updateModuleStatus,
  type GenerateLearningPathPayload,
  type ModuleStatus,
} from "@/lib/api/learning-path";

export const learningPathKeys = {
  all: ["learning-path"] as const,
  detail: (learnerId: string) => [...learningPathKeys.all, learnerId] as const,
};

export function useLearningPath(learnerId?: string) {
  return useQuery({
    queryKey: learningPathKeys.detail(learnerId ?? "unknown"),
    queryFn: () => getLearningPath(learnerId as string),
    enabled: Boolean(learnerId),
  });
}

export function useGenerateLearningPath() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GenerateLearningPathPayload) => generateLearningPath(payload),
    onSuccess: (path) => {
      queryClient.setQueryData(learningPathKeys.detail(path.learnerId), path);
      queryClient.invalidateQueries({ queryKey: learningPathKeys.all });
    },
  });
}

export function useUpdateModuleStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { learnerId: string; moduleId: string; status: ModuleStatus }) =>
      updateModuleStatus(payload),
    onSuccess: (path) => {
      queryClient.setQueryData(learningPathKeys.detail(path.learnerId), path);
    },
  });
}
