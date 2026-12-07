import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatOptionsSchema, type FormatOptions } from "./format-options.js";
import { formatSchema, type Format } from "./format.js";
import { inputSchema, type Input } from "./input.js";
import { pathOptionsSchema, type PathOptions } from "./path-options.js";

export type DatasetsRequest = {
  /**
   * The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9),
   * hyphen (-), period (.), and space.
   */
  name: string;
  /** The file format of a dataset that is created from an Amazon S3 file or folder. */
  format?: Format;
  formatOptions?: FormatOptions;
  input: Input;
  pathOptions?: PathOptions;
  /** Metadata tags to apply to this dataset. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsRequestSchema: Schema<DatasetsRequest> = s.object<DatasetsRequest>(
  {
    name: s.string(),
    format: s.optional(s.lazy(() => formatSchema)),
    formatOptions: s.optional(s.lazy(() => formatOptionsSchema)),
    input: inputSchema,
    pathOptions: s.optional(s.lazy(() => pathOptionsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      format: "Format",
      formatOptions: "FormatOptions",
      input: "Input",
      pathOptions: "PathOptions",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
