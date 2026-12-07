import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether Amazon CloudWatch logging is enabled for this job. */
export const LogSubscription = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type LogSubscription = (typeof LogSubscription)[keyof typeof LogSubscription] | (string & {});

export const logSubscriptionSchema: EnumSchema<LogSubscription> = s.enumOf<LogSubscription>(LogSubscription);
