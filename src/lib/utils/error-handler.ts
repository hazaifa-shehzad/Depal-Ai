export interface NormalizedError {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
}

export function normalizeError(error: unknown): NormalizedError {
  if (error instanceof Error) {
    return {
      message: error.message || "Something went wrong.",
      code: error.name,
    };
  }

  if (typeof error === "object" && error !== null) {
    const record = error as Record<string, unknown>;
    return {
      message:
        typeof record.message === "string" ? record.message : "Something went wrong.",
      status: typeof record.status === "number" ? record.status : undefined,
      code: typeof record.code === "string" ? record.code : undefined,
      details: record.details,
    };
  }

  return {
    message: typeof error === "string" ? error : "Something went wrong.",
  };
}

export function getErrorMessage(error: unknown): string {
  return normalizeError(error).message;
}

export function isNetworkError(error: unknown): boolean {
  const message = getErrorMessage(error).toLowerCase();
  return message.includes("network") || message.includes("failed to fetch");
}
