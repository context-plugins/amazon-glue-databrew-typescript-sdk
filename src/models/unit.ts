import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for
 * validation.
 */
export const Unit = {
  Count: "COUNT",
  Percentage: "PERCENTAGE",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
