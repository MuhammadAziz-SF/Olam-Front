const camelKey = (key: string) => key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());

export function normalizeApi<T>(value: unknown): T {
  if (Array.isArray(value)) return value.map((item) => normalizeApi(item)) as T;
  if (value !== null && typeof value === 'object') {
    const result = Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        camelKey(key),
        key === 'value' ? item : normalizeApi(item),
      ])
    ) as Record<string, unknown>;
    if (Array.isArray(result.doctorSpecialties)) {
      result.specialties = result.doctorSpecialties
        .map((entry: unknown) => (entry as { specialty?: unknown }).specialty)
        .filter(Boolean);
    }
    return result as T;
  }
  return value as T;
}
