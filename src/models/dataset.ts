import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatOptionsSchema, type FormatOptions } from "./format-options.js";
import { formatSchema, type Format } from "./format.js";
import { inputSchema, type Input } from "./input.js";
import { pathOptionsSchema, type PathOptions } from "./path-options.js";
import { sourceSchema, type Source } from "./source.js";

export type Dataset = {
  /** The ID of the Amazon Web Services account that owns the dataset. */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the user who created the dataset. */
  createdBy?: string;
  /** The date and time that the dataset was created. */
  createDate?: Date;
  /** The unique name of the dataset. */
  name: string;
  /** The file format of a dataset that is created from an Amazon S3 file or folder. */
  format?: Format;
  formatOptions?: FormatOptions;
  input: Input;
  /** The last modification date and time of the dataset. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) of the user who last modified the dataset. */
  lastModifiedBy?: string;
  /** The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog. */
  source?: Source;
  pathOptions?: PathOptions;
  /** Metadata tags that have been applied to the dataset. */
  tags?: Record<string, string>;
  /** The unique Amazon Resource Name (ARN) for the dataset. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetSchema: Schema<Dataset> = s.object<Dataset>(
  {
    accountId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    name: s.string(),
    format: s.optional(s.lazy(() => formatSchema)),
    formatOptions: s.optional(s.lazy(() => formatOptionsSchema)),
    input: inputSchema,
    lastModifiedDate: s.optional(s.dateTime()),
    lastModifiedBy: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    pathOptions: s.optional(s.lazy(() => pathOptionsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    resourceArn: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      createdBy: "CreatedBy",
      createDate: "CreateDate",
      name: "Name",
      format: "Format",
      formatOptions: "FormatOptions",
      input: "Input",
      lastModifiedDate: "LastModifiedDate",
      lastModifiedBy: "LastModifiedBy",
      source: "Source",
      pathOptions: "PathOptions",
      tags: "Tags",
      resourceArn: "ResourceArn",
    },
  },
  { additionalProperties: s.json() },
);
