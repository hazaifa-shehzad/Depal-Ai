"use client";

import { useCallback, useMemo, useState } from "react";
import {
  dashboardFiltersSchema,
  DEFAULT_DASHBOARD_FILTERS,
  type DashboardFilters,
} from "@/lib/validations/filters.schema";

export function useDashboardFilters(initialFilters: Partial<DashboardFilters> = {}) {
  const [filters, setFilters] = useState<DashboardFilters>(() =>
    dashboardFiltersSchema.parse({ ...DEFAULT_DASHBOARD_FILTERS, ...initialFilters }),
  );

  const updateFilter = useCallback(<K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => {
    setFilters((current) => dashboardFiltersSchema.parse({ ...current, [key]: value }));
  }, []);

  const updateFilters = useCallback((nextFilters: Partial<DashboardFilters>) => {
    setFilters((current) => dashboardFiltersSchema.parse({ ...current, ...nextFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_DASHBOARD_FILTERS);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return Object.entries(filters).some(([key, value]) => {
      const defaultValue = DEFAULT_DASHBOARD_FILTERS[key as keyof DashboardFilters];
      return value !== defaultValue;
    });
  }, [filters]);

  return {
    filters,
    updateFilter,
    updateFilters,
    resetFilters,
    hasActiveFilters,
  };
}
