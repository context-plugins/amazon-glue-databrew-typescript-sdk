import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JsonOptions = {
  /** A value that specifies whether JSON input contains embedded new line characters. */
  multiLine?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jsonOptionsSchema: Schema<JsonOptions> = s.object<JsonOptions>(
  {
    multiLine: s.optional(s.boolean()),
    _keysMap: {
      multiLine: "MultiLine",
    },
  },
  { additionalProperties: s.json() },
);
