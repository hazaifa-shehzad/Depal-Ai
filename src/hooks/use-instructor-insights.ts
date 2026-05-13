"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  generateInstructorInsights,
  getInstructorInsights,
  type InstructorInsightPayload,
} from "@/lib/api/instructor";
import type { DashboardFilters } from "@/lib/validations/filters.schema";

export const instructorInsightKeys = {
  all: ["instructor-insights"] as const,
  list: (filters: Partial<DashboardFilters> & { instructorId?: string }) =>
    [...instructorInsightKeys.all, filters] as const,
};

export function useInstructorInsights(
  filters: Partial<DashboardFilters> & { instructorId?: string } = {},
) {
  return useQuery({
    queryKey: instructorInsightKeys.list(filters),
    queryFn: () => getInstructorInsights(filters),
  });
}

export function useGenerateInstructorInsights() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: InstructorInsightPayload) => generateInstructorInsights(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: instructorInsightKeys.all });
    },
  });
}
