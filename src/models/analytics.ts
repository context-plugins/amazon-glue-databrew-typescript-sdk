import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Controls if analytics computation is enabled or disabled. Enabled by default. */
export const Analytics = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type Analytics = (typeof Analytics)[keyof typeof Analytics] | (string & {});

export const analyticsSchema: EnumSchema<Analytics> = s.enumOf<Analytics>(Analytics);
