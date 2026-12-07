import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Amazon CloudWatch logging for the job run. */
export const LogSubscriptionVariantUhmntv = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type LogSubscriptionVariantUhmntv =
  | (typeof LogSubscriptionVariantUhmntv)[keyof typeof LogSubscriptionVariantUhmntv]
  | (string & {});

export const logSubscriptionVariantUhmntvSchema: EnumSchema<LogSubscriptionVariantUhmntv> =
  s.enumOf<LogSubscriptionVariantUhmntv>(LogSubscriptionVariantUhmntv);
