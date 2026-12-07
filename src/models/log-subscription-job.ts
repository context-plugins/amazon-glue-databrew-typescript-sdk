import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Amazon CloudWatch logging for the job. */
export const LogSubscriptionJob = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type LogSubscriptionJob = (typeof LogSubscriptionJob)[keyof typeof LogSubscriptionJob] | (string & {});

export const logSubscriptionJobSchema: EnumSchema<LogSubscriptionJob> =
  s.enumOf<LogSubscriptionJob>(LogSubscriptionJob);
