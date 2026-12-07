import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined in
 * the selected ruleset.
 */
export const ValidationMode = {
  CheckAll: "CHECK_ALL",
} as const;
export type ValidationMode = (typeof ValidationMode)[keyof typeof ValidationMode] | (string & {});

export const validationModeSchema: EnumSchema<ValidationMode> = s.enumOf<ValidationMode>(ValidationMode);
