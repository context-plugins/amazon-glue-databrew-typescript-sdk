import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Schedule = {
  /** The ID of the Amazon Web Services account that owns the schedule. */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the user who created the schedule. */
  createdBy?: string;
  /** The date and time that the schedule was created. */
  createDate?: Date;
  /** A list of jobs to be run, according to the schedule. */
  jobNames?: string[];
  /** The Amazon Resource Name (ARN) of the user who last modified the schedule. */
  lastModifiedBy?: string;
  /** The date and time when the schedule was last modified. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) of the schedule. */
  resourceArn?: string;
  /**
   * The dates and times when the job is to run. For more information, see Cron expressions in the
   * Glue DataBrew Developer Guide.
   */
  cronExpression?: string;
  /** Metadata tags that have been applied to the schedule. */
  tags?: Record<string, string>;
  /** The name of the schedule. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    accountId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    jobNames: s.optional(s.array(s.string())),
    lastModifiedBy: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    resourceArn: s.optional(s.string()),
    cronExpression: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    name: s.string(),
    _keysMap: {
      accountId: "AccountId",
      createdBy: "CreatedBy",
      createDate: "CreateDate",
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
