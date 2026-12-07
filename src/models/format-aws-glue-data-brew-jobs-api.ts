import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data format of the output of the job. */
export const FormatAwsGlueDataBrewJobsApi = {
  Csv: "CSV",
  Json: "JSON",
  Parquet: "PARQUET",
  Glueparquet: "GLUEPARQUET",
  Avro: "AVRO",
  Orc: "ORC",
  Xml: "XML",
  Tableauhyper: "TABLEAUHYPER",
} as const;
export type FormatAwsGlueDataBrewJobsApi =
  | (typeof FormatAwsGlueDataBrewJobsApi)[keyof typeof FormatAwsGlueDataBrewJobsApi]
  | (string & {});

export const formatAwsGlueDataBrewJobsApiSchema: EnumSchema<FormatAwsGlueDataBrewJobsApi> =
  s.enumOf<FormatAwsGlueDataBrewJobsApi>(FormatAwsGlueDataBrewJobsApi);
