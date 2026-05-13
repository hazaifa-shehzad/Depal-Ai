import { z } from "zod";

export const dateRangeSchema = z.enum(["7d", "30d", "90d", "all"]);
export const riskLevelFilterSchema = z.enum(["all", "low", "medium", "high"]);
export const learnerStatusSchema = z.enum(["all", "active", "inactive", "completed", "at_risk"]);

export const dashboardFiltersSchema = z.object({
  query: z.string().trim().default(""),
  courseId: z.string().default("all"),
  dateRange: dateRangeSchema.default("30d"),
  riskLevel: riskLevelFilterSchema.default("all"),
  status: learnerStatusSchema.default("all"),
});

export type DateRangeFilter = z.infer<typeof dateRangeSchema>;
export type RiskLevelFilter = z.infer<typeof riskLevelFilterSchema>;
export type LearnerStatusFilter = z.infer<typeof learnerStatusSchema>;
export type DashboardFilters = z.infer<typeof dashboardFiltersSchema>;

export const DEFAULT_DASHBOARD_FILTERS: DashboardFilters = {
  query: "",
  courseId: "all",
  dateRange: "30d",
  riskLevel: "all",
  status: "all",
};
