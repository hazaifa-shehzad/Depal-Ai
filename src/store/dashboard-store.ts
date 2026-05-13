"use client";

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import type {
  CourseAnalytics,
  DashboardFilters,
  DashboardMetrics,
  DashboardPeriod,
  DashboardSnapshot,
  InstructorInsight,
  TimeSeriesPoint,
} from "../types/dashboard";
import type { RiskOverview } from "../types/risk";

interface DashboardStoreState {
  metrics: DashboardMetrics | null;
  learnerTrend: TimeSeriesPoint[];
  scoreTrend: TimeSeriesPoint[];
  courseAnalytics: CourseAnalytics[];
  riskOverview: RiskOverview | null;
  insights: InstructorInsight[];
  filters: DashboardFilters;
  isLoading: boolean;
  error: string | null;
  lastSyncedAt: string | null;
}

interface DashboardStoreActions {
  setSnapshot: (snapshot: DashboardSnapshot) => void;
  setMetrics: (metrics: DashboardMetrics | null) => void;
  setLearnerTrend: (trend: TimeSeriesPoint[]) => void;
  setScoreTrend: (trend: TimeSeriesPoint[]) => void;
  setCourseAnalytics: (analytics: CourseAnalytics[]) => void;
  setRiskOverview: (overview: RiskOverview | null) => void;
  setInsights: (insights: InstructorInsight[]) => void;
  addInsight: (insight: InstructorInsight) => void;
  removeInsight: (insightId: string) => void;
  setFilters: (filters: Partial<DashboardFilters>) => void;
  setPeriod: (period: DashboardPeriod) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  resetDashboard: () => void;
}

type DashboardStore = DashboardStoreState & DashboardStoreActions;

const defaultFilters: DashboardFilters = {
  period: "30d",
  courseId: "all",
  cohortId: "all",
  roleView: "all",
  search: "",
};

const initialState: DashboardStoreState = {
  metrics: null,
  learnerTrend: [],
  scoreTrend: [],
  courseAnalytics: [],
  riskOverview: null,
  insights: [],
  filters: defaultFilters,
  isLoading: false,
  error: null,
  lastSyncedAt: null,
};

export const useDashboardStore = create<DashboardStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setSnapshot: (snapshot) => {
          set(
            {
              metrics: snapshot.metrics,
              learnerTrend: snapshot.learnerTrend,
              scoreTrend: snapshot.scoreTrend,
              courseAnalytics: snapshot.courseAnalytics,
              riskOverview: snapshot.riskOverview,
              insights: snapshot.insights,
              lastSyncedAt: snapshot.generatedAt,
              isLoading: false,
              error: null,
            },
            false,
            "dashboard/setSnapshot",
          );
        },

        setMetrics: (metrics) => {
          set({ metrics, error: null }, false, "dashboard/setMetrics");
        },

        setLearnerTrend: (learnerTrend) => {
          set({ learnerTrend }, false, "dashboard/setLearnerTrend");
        },

        setScoreTrend: (scoreTrend) => {
          set({ scoreTrend }, false, "dashboard/setScoreTrend");
        },

        setCourseAnalytics: (courseAnalytics) => {
          set({ courseAnalytics }, false, "dashboard/setCourseAnalytics");
        },

        setRiskOverview: (riskOverview) => {
          set({ riskOverview }, false, "dashboard/setRiskOverview");
        },

        setInsights: (insights) => {
          set({ insights }, false, "dashboard/setInsights");
        },

        addInsight: (insight) => {
          set(
            (state) => ({ insights: [insight, ...state.insights] }),
            false,
            "dashboard/addInsight",
          );
        },

        removeInsight: (insightId) => {
          set(
            (state) => ({ insights: state.insights.filter((insight) => insight.id !== insightId) }),
            false,
            "dashboard/removeInsight",
          );
        },

        setFilters: (filters) => {
          set(
            (state) => ({
              filters: {
                ...state.filters,
                ...filters,
              },
            }),
            false,
            "dashboard/setFilters",
          );
        },

        setPeriod: (period) => {
          set(
            (state) => ({
              filters: {
                ...state.filters,
                period,
              },
            }),
            false,
            "dashboard/setPeriod",
          );
        },

        setLoading: (isLoading) => {
          set({ isLoading }, false, "dashboard/setLoading");
        },

        setError: (error) => {
          set({ error, isLoading: false }, false, "dashboard/setError");
        },

        resetDashboard: () => {
          set(initialState, false, "dashboard/resetDashboard");
        },
      }),
      {
        name: "atompath-dashboard-store",
        storage: createJSONStorage(() => localStorage),
        partialize: (state: DashboardStore) => ({ filters: state.filters }),
      },
    ),
    { name: "DashboardStore" },
  ),
);

export const selectFilteredCourseAnalytics = (state: DashboardStore) => {
  const { courseId, search } = state.filters;
  const normalizedSearch = search.trim().toLowerCase();

  return state.courseAnalytics.filter((course) => {
    const matchesCourse = courseId === "all" || course.courseId === courseId;
    const matchesSearch = !normalizedSearch || course.courseTitle.toLowerCase().includes(normalizedSearch);

    return matchesCourse && matchesSearch;
  });
};
