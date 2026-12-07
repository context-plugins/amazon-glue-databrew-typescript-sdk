import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExcelOptions = {
  /** One or more named sheets in the Excel file that will be included in the dataset. */
  sheetNames?: string[];
  /** One or more sheet numbers in the Excel file that will be included in the dataset. */
  sheetIndexes?: number[];
  /**
   * A variable that specifies whether the first row in the file is parsed as the header. If this
   * value is false, column names are auto-generated.
   */
  headerRow?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const excelOptionsSchema: Schema<ExcelOptions> = s.object<ExcelOptions>(
  {
    sheetNames: s.optional(s.array(s.string())),
    sheetIndexes: s.optional(s.array(s.int())),
    headerRow: s.optional(s.boolean()),
    _keysMap: {
      sheetNames: "SheetNames",
      sheetIndexes: "SheetIndexes",
      headerRow: "HeaderRow",
    },
  },
  { additionalProperties: s.json() },
);
