import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchedulesRequestUpdateSchedule = {
  /** The name or names of one or more jobs to be run for this schedule. */
  jobNames?: string[];
  /**
   * The date or dates and time or times when the jobs are to be run. For more information, see Cron
   * expressions in the Glue DataBrew Developer Guide.
   */
  cronExpression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulesRequestUpdateScheduleSchema: Schema<SchedulesRequestUpdateSchedule> =
  s.object<SchedulesRequestUpdateSchedule>(
    {
      jobNames: s.optional(s.array(s.string())),
      cronExpression: s.string(),
      _keysMap: {
        jobNames: "JobNames",
        cronExpression: "CronExpression",
      },
    },
    { additionalProperties: s.json() },
  );
