import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The location of the data for this dataset, Amazon S3 or the Glue Data Catalog. */
export const SourceDescribeDatasetResponse = {
  S3: "S3",
  DataCatalog: "DATA-CATALOG",
  Database: "DATABASE",
} as const;
export type SourceDescribeDatasetResponse =
  | (typeof SourceDescribeDatasetResponse)[keyof typeof SourceDescribeDatasetResponse]
  | (string & {});

export const sourceDescribeDatasetResponseSchema: EnumSchema<SourceDescribeDatasetResponse> =
  s.enumOf<SourceDescribeDatasetResponse>(SourceDescribeDatasetResponse);
