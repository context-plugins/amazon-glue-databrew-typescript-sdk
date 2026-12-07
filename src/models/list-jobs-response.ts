import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type ListJobsResponse = {
  /** A list of jobs that are defined. */
  jobs: Job[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsResponseSchema: Schema<ListJobsResponse> = s.object<ListJobsResponse>(
  {
    jobs: s.array(s.lazy(() => jobSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      jobs: "Jobs",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
