import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch
 * writes one log stream for each job run.
 */
export const LogSubscriptionAwsGlueDataBrewProfileJobsApi = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type LogSubscriptionAwsGlueDataBrewProfileJobsApi =
  | (typeof LogSubscriptionAwsGlueDataBrewProfileJobsApi)[keyof typeof LogSubscriptionAwsGlueDataBrewProfileJobsApi]
  | (string & {});

export const logSubscriptionAwsGlueDataBrewProfileJobsApiSchema: EnumSchema<LogSubscriptionAwsGlueDataBrewProfileJobsApi> =
  s.enumOf<LogSubscriptionAwsGlueDataBrewProfileJobsApi>(LogSubscriptionAwsGlueDataBrewProfileJobsApi);
