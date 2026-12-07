import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CsvOptions = {
  /** A single character that specifies the delimiter being used in the CSV file. */
  delimiter?: string;
  /**
   * A variable that specifies whether the first row in the file is parsed as the header. If this
   * value is false, column names are auto-generated.
   */
  headerRow?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const csvOptionsSchema: Schema<CsvOptions> = s.object<CsvOptions>(
  {
    delimiter: s.optional(s.string()),
    headerRow: s.optional(s.boolean()),
    _keysMap: {
      delimiter: "Delimiter",
      headerRow: "HeaderRow",
    },
  },
  { additionalProperties: s.json() },
);
