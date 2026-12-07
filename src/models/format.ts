import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file format of a dataset that is created from an Amazon S3 file or folder. */
export const Format = {
  Csv: "CSV",
  Json: "JSON",
  Parquet: "PARQUET",
  Excel: "EXCEL",
  Orc: "ORC",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
