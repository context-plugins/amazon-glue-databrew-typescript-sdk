import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateScheduleResponse = {
  /** The name of the schedule that was updated. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduleResponseSchema: Schema<UpdateScheduleResponse> = s.object<UpdateScheduleResponse>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
