import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { csvOutputOptionsSchema, type CsvOutputOptions } from "./csv-output-options.js";

export type OutputFormatOptions = {
  csv?: CsvOutputOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputFormatOptionsSchema: Schema<OutputFormatOptions> = s.object<OutputFormatOptions>(
  {
    csv: s.optional(s.lazy(() => csvOutputOptionsSchema)),
    _keysMap: {
      csv: "Csv",
    },
  },
  { additionalProperties: s.json() },
);
