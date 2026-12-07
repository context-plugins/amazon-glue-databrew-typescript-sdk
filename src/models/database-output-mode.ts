import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The output mode to write into the database. Currently supported option: NEW_TABLE. */
export const DatabaseOutputMode = {
  NewTable: "NEW_TABLE",
} as const;
export type DatabaseOutputMode = (typeof DatabaseOutputMode)[keyof typeof DatabaseOutputMode] | (string & {});

export const databaseOutputModeSchema: EnumSchema<DatabaseOutputMode> =
  s.enumOf<DatabaseOutputMode>(DatabaseOutputMode);
