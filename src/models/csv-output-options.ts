import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CsvOutputOptions = {
  /** A single character that specifies the delimiter used to create CSV job output. */
  delimiter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const csvOutputOptionsSchema: Schema<CsvOutputOptions> = s.object<CsvOutputOptions>(
  {
    delimiter: s.optional(s.string()),
    _keysMap: {
      delimiter: "Delimiter",
    },
  },
  { additionalProperties: s.json() },
);
