import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartJobRunResponse = {
  /** A system-generated identifier for this particular job run. */
  runId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startJobRunResponseSchema: Schema<StartJobRunResponse> = s.object<StartJobRunResponse>(
  {
    runId: s.string(),
    _keysMap: {
      runId: "RunId",
    },
  },
  { additionalProperties: s.json() },
);
