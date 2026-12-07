import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatOptionsSchema, type FormatOptions } from "./format-options.js";
import { formatSchema, type Format } from "./format.js";
import { inputSchema, type Input } from "./input.js";
import { pathOptionsSchema, type PathOptions } from "./path-options.js";
import {
  sourceDescribeDatasetResponseSchema,
  type SourceDescribeDatasetResponse,
} from "./source-describe-dataset-response.js";

export type DescribeDatasetResponse = {
  /** The identifier (user name) of the user who created the dataset. */
  createdBy?: string;
  /** The date and time that the dataset was created. */
  createDate?: Date;
  /** The name of the dataset. */
  name: string;
  /** The file format of a dataset that is created from an Amazon S3 file or folder. */
  format?: Format;
  formatOptions?: FormatOptions;
  input: Input;
  /** The date and time that the dataset was last modified. */
  lastModifiedDate?: Date;
  /** The identifier (user name) of the user who last modified the dataset. */
  lastModifiedBy?: string;
  /** The location of the data for this dataset, Amazon S3 or the Glue Data Catalog. */
  source?: SourceDescribeDatasetResponse;
  pathOptions?: PathOptions;
  /** Metadata tags associated with this dataset. */
  tags?: Record<string, string>;
  /** The Amazon Resource Name (ARN) of the dataset. */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDatasetResponseSchema: Schema<DescribeDatasetResponse> =
  s.object<DescribeDatasetResponse>(
    {
      createdBy: s.optional(s.string()),
      createDate: s.optional(s.dateTime()),
      name: s.string(),
      format: s.optional(s.lazy(() => formatSchema)),
      formatOptions: s.optional(s.lazy(() => formatOptionsSchema)),
      input: inputSchema,
      lastModifiedDate: s.optional(s.dateTime()),
      lastModifiedBy: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceDescribeDatasetResponseSchema)),
      pathOptions: s.optional(s.lazy(() => pathOptionsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      resourceArn: s.optional(s.string()),
      _keysMap: {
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
