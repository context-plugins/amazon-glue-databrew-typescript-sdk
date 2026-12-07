import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A value that determines whether the profile job is run on the entire dataset or a specified
 * number of rows. This value must be one of the following: FULL_DATASET - The profile job is run on
 * the entire dataset. CUSTOM_ROWS - The profile job is run on the number of rows specified in the
 * Size parameter.
 */
export const Mode = {
  FullDataset: "FULL_DATASET",
  CustomRows: "CUSTOM_ROWS",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
