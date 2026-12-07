import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchedulesRequest = {
  /** The name or names of one or more jobs to be run. */
  jobNames?: string[];
  /**
   * The date or dates and time or times when the jobs are to be run. For more information, see Cron
   * expressions in the Glue DataBrew Developer Guide.
   */
  cronExpression: string;
  /** Metadata tags to apply to this schedule. */
  tags?: Record<string, string>;
  /**
   * A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-),
   * period (.), and space.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulesRequestSchema: Schema<SchedulesRequest> = s.object<SchedulesRequest>(
  {
    jobNames: s.optional(s.array(s.string())),
    cronExpression: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    name: s.string(),
    _keysMap: {
      jobNames: "JobNames",
      cronExpression: "CronExpression",
      tags: "Tags",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
