import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog. */
export const Source = {
  S3: "S3",
  DataCatalog: "DATA-CATALOG",
  Database: "DATABASE",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
