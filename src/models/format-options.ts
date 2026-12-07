import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { csvOptionsSchema, type CsvOptions } from "./csv-options.js";
import { excelOptionsSchema, type ExcelOptions } from "./excel-options.js";
import { jsonOptionsSchema, type JsonOptions } from "./json-options.js";

export type FormatOptions = {
  json?: JsonOptions;
  excel?: ExcelOptions;
  csv?: CsvOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formatOptionsSchema: Schema<FormatOptions> = s.object<FormatOptions>(
  {
    json: s.optional(s.lazy(() => jsonOptionsSchema)),
    excel: s.optional(s.lazy(() => excelOptionsSchema)),
    csv: s.optional(s.lazy(() => csvOptionsSchema)),
    _keysMap: {
      json: "Json",
      excel: "Excel",
      csv: "Csv",
    },
  },
  { additionalProperties: s.json() },
);
