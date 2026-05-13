import { APP_CONFIG } from "@/lib/constants/app-config";

export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: Record<string, unknown>;
}

export interface ApiClientOptions extends RequestInit {
  params?: Record<string, string | number | boolean | null | undefined>;
}

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

function buildUrl(endpoint: string, params?: ApiClientOptions["params"]): string {
  const baseUrl = APP_CONFIG.apiBaseUrl.replace(/\/$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const isAbsoluteEndpoint = endpoint.startsWith("http://") || endpoint.startsWith("https://");
  const isAbsoluteBase = baseUrl.startsWith("http://") || baseUrl.startsWith("https://");
  const target = isAbsoluteEndpoint ? endpoint : `${baseUrl}${normalizedEndpoint}`;
  const url = new URL(target, APP_CONFIG.appUrl);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return isAbsoluteEndpoint || isAbsoluteBase ? url.toString() : `${url.pathname}${url.search}`;
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null && "message" in payload
        ? String((payload as { message?: unknown }).message)
        : `Request failed with status ${response.status}`;

    throw new ApiError(message, response.status, payload);
  }

  return payload as T;
}

export async function apiClient<T>(
  endpoint: string,
  { params, headers, body, ...options }: ApiClientOptions = {},
): Promise<T> {
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const requestHeaders: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...headers,
  };

  const response = await fetch(buildUrl(endpoint, params), {
    ...options,
    headers: requestHeaders,
    body,
  });

  return parseResponse<T>(response);
}

export const http = {
  get: <T>(endpoint: string, options?: ApiClientOptions) =>
    apiClient<T>(endpoint, { ...options, method: "GET" }),
  post: <T, P = unknown>(endpoint: string, payload?: P, options?: ApiClientOptions) =>
    apiClient<T>(endpoint, {
      ...options,
      method: "POST",
      body: payload instanceof FormData ? payload : JSON.stringify(payload ?? {}),
    }),
  put: <T, P = unknown>(endpoint: string, payload?: P, options?: ApiClientOptions) =>
    apiClient<T>(endpoint, {
      ...options,
      method: "PUT",
      body: payload instanceof FormData ? payload : JSON.stringify(payload ?? {}),
    }),
  patch: <T, P = unknown>(endpoint: string, payload?: P, options?: ApiClientOptions) =>
    apiClient<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: payload instanceof FormData ? payload : JSON.stringify(payload ?? {}),
    }),
  delete: <T>(endpoint: string, options?: ApiClientOptions) =>
    apiClient<T>(endpoint, { ...options, method: "DELETE" }),
};
