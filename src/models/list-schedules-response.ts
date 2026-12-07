import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleSchema, type Schedule } from "./schedule.js";

export type ListSchedulesResponse = {
  /** A list of schedules that are defined. */
  schedules: Schedule[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchedulesResponseSchema: Schema<ListSchedulesResponse> = s.object<ListSchedulesResponse>(
  {
    schedules: s.array(s.lazy(() => scheduleSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      schedules: "Schedules",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
