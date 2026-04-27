/**
 * Prettify type to see a list of attributes when hovering over a type
 * instead of seeing a complex type definition.
 */
export type PrettifyTypes<T> = {
  [K in keyof T]: T[K];
};

/**
 * Extract the underlying scalar type from a Prisma update field.
 *
 * - If the field is an update operation object like `{ set: T }`, extract `T`.
 * - If the field is already a scalar (string, number, boolean, null, string[], or undefined), keep it as-is.
 * - Otherwise, discard (`never`).
 */
export type ExtractScalarField<T> = T extends { set: infer U }
  ? U
  : T extends string | number | boolean | null | string[] | undefined
    ? T
    : never;

/**
 * Convert a Prisma update input type to a plain object of scalar values.
 *
 * Example: converts Prisma's `StringFieldUpdateOperationsInput` or `IntFieldUpdateOperationsInput`
 * into a simple `string` or `number`.
 */
export type UnwrapPrismaScalars<T> = {
  [K in keyof T]?: ExtractScalarField<T[K]>;
};
