import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopJobRunResponse = {
  /** The ID of the job run that you stopped. */
  runId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopJobRunResponseSchema: Schema<StopJobRunResponse> = s.object<StopJobRunResponse>(
  {
    runId: s.string(),
    _keysMap: {
      runId: "RunId",
    },
  },
  { additionalProperties: s.json() },
);
