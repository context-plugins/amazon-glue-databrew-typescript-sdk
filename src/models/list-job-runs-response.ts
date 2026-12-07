import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobRunSchema, type JobRun } from "./job-run.js";

export type ListJobRunsResponse = {
  /** A list of job runs that have occurred for the specified job. */
  jobRuns: JobRun[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobRunsResponseSchema: Schema<ListJobRunsResponse> = s.object<ListJobRunsResponse>(
  {
    jobRuns: s.array(s.lazy(() => jobRunSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      jobRuns: "JobRuns",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
