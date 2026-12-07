import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatOptionsSchema, type FormatOptions } from "./format-options.js";
import { formatSchema, type Format } from "./format.js";
import { inputSchema, type Input } from "./input.js";
import { pathOptionsSchema, type PathOptions } from "./path-options.js";

export type DatasetsRequestUpdateDataset = {
  /** The file format of a dataset that is created from an Amazon S3 file or folder. */
  format?: Format;
  formatOptions?: FormatOptions;
  input: Input;
  pathOptions?: PathOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsRequestUpdateDatasetSchema: Schema<DatasetsRequestUpdateDataset> =
  s.object<DatasetsRequestUpdateDataset>(
    {
      format: s.optional(s.lazy(() => formatSchema)),
      formatOptions: s.optional(s.lazy(() => formatOptionsSchema)),
      input: inputSchema,
      pathOptions: s.optional(s.lazy(() => pathOptionsSchema)),
      _keysMap: {
        format: "Format",
        formatOptions: "FormatOptions",
        input: "Input",
        pathOptions: "PathOptions",
      },
    },
    { additionalProperties: s.json() },
  );
