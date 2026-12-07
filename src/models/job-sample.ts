import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type JobSample = {
  /**
   * A value that determines whether the profile job is run on the entire dataset or a specified
   * number of rows. This value must be one of the following: FULL_DATASET - The profile job is run
   * on the entire dataset. CUSTOM_ROWS - The profile job is run on the number of rows specified in
   * the Size parameter.
   */
  mode?: Mode;
  /**
   * The Size parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the
   * specified number of rows. The maximum value for size is Long.MAX_VALUE. Long.MAX_VALUE =
   * 9223372036854775807
   */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSampleSchema: Schema<JobSample> = s.object<JobSample>(
  {
    mode: s.optional(s.lazy(() => modeSchema)),
    size: s.optional(s.int()),
    _keysMap: {
      mode: "Mode",
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
