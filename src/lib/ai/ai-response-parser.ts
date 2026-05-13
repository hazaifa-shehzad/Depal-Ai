export interface ParsedAIResponse<T> {
  data: T;
  raw: string;
  repaired: boolean;
}

export function cleanAIJsonResponse(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();
}

function extractFirstJsonBlock(value: string): string {
  const cleaned = cleanAIJsonResponse(value);
  const objectStart = cleaned.indexOf("{");
  const arrayStart = cleaned.indexOf("[");

  if (objectStart === -1 && arrayStart === -1) return cleaned;

  const startsWithArray = arrayStart !== -1 && (arrayStart < objectStart || objectStart === -1);
  const start = startsWithArray ? arrayStart : objectStart;
  const endChar = startsWithArray ? "]" : "}";
  const end = cleaned.lastIndexOf(endChar);

  return end > start ? cleaned.slice(start, end + 1) : cleaned.slice(start);
}

export function parseAIJson<T>(raw: string): ParsedAIResponse<T> {
  const json = extractFirstJsonBlock(raw);

  try {
    return {
      data: JSON.parse(json) as T,
      raw,
      repaired: json !== raw.trim(),
    };
  } catch (error) {
    throw new Error(
      `Unable to parse AI response as JSON. ${error instanceof Error ? error.message : ""}`.trim(),
    );
  }
}

export function safeParseAIJson<T>(raw: string, fallback: T): ParsedAIResponse<T> {
  try {
    return parseAIJson<T>(raw);
  } catch {
    return {
      data: fallback,
      raw,
      repaired: false,
    };
  }
}

export function ensureArrayResponse<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (value && typeof value === "object" && "items" in value) {
    const items = (value as { items?: unknown }).items;
    return Array.isArray(items) ? (items as T[]) : [];
  }
  return [];
}
