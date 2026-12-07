import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeScheduleResponse = {
  /** The date and time that the schedule was created. */
  createDate?: Date;
  /** The identifier (user name) of the user who created the schedule. */
  createdBy?: string;
  /** The name or names of one or more jobs to be run by using the schedule. */
  jobNames?: string[];
  /** The identifier (user name) of the user who last modified the schedule. */
  lastModifiedBy?: string;
  /** The date and time that the schedule was last modified. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) of the schedule. */
  resourceArn?: string;
  /**
   * The date or dates and time or times when the jobs are to be run for the schedule. For more
   * information, see Cron expressions in the Glue DataBrew Developer Guide.
   */
  cronExpression?: string;
  /** Metadata tags associated with this schedule. */
  tags?: Record<string, string>;
  /** The name of the schedule. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScheduleResponseSchema: Schema<DescribeScheduleResponse> =
  s.object<DescribeScheduleResponse>(
    {
      createDate: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      jobNames: s.optional(s.array(s.string())),
      lastModifiedBy: s.optional(s.string()),
      lastModifiedDate: s.optional(s.dateTime()),
      resourceArn: s.optional(s.string()),
      cronExpression: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      name: s.string(),
      _keysMap: {
        createDate: "CreateDate",
        createdBy: "CreatedBy",
        jobNames: "JobNames",
        lastModifiedBy: "LastModifiedBy",
        lastModifiedDate: "LastModifiedDate",
        resourceArn: "ResourceArn",
        cronExpression: "CronExpression",
        tags: "Tags",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
