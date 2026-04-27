/**
 * Remove keys with `undefined`, empty string (""), or whitespace-only string values from an object.
 *
 * Useful for PATCH requests when you want to:
 * - Only send defined and meaningful fields to the database
 * - Keep `exactOptionalPropertyTypes=true` TypeScript-safe
 *
 * @param obj - Input object with optional fields
 * @returns New object with all `undefined`, empty, or whitespace-only values removed
 */
export const removeUndefinedFields = <T extends object>(obj: T) => {
  const cleaned: Partial<{ [K in keyof T]: Exclude<T[K], undefined | ""> }> =
    {};

  for (const key in obj) {
    const value = obj[key];
    if (
      value !== undefined &&
      !(typeof value === "string" && value.trim() === "")
    ) {
      cleaned[key as keyof T] = value as Exclude<T[typeof key], undefined | "">;
    }
  }

  return cleaned;
};
