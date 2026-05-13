export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiStatus = "idle" | "loading" | "success" | "error";

export type SortDirection = "asc" | "desc";

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: ApiError;
  requestId?: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface QueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
  filters?: Record<string, string | number | boolean | string[] | undefined>;
}

export interface RequestOptions {
  method?: HttpMethod;
  headers?: HeadersInit;
  body?: unknown;
  signal?: AbortSignal;
  cache?: RequestCache;
}

export interface AsyncState<T> {
  status: ApiStatus;
  data: T | null;
  error: ApiError | null;
  updatedAt?: string;
}

export type ApiRoute =
  | "/api/ai/learning-path"
  | "/api/ai/risk-prediction"
  | "/api/ai/instructor-insights"
  | "/api/courses"
  | "/api/learners"
  | "/api/dashboard";

export const createEmptyAsyncState = <T>(): AsyncState<T> => ({
  status: "idle",
  data: null,
  error: null,
});
