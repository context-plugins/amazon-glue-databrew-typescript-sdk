import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { databaseOutputModeSchema, type DatabaseOutputMode } from "./database-output-mode.js";
import {
  databaseTableOutputOptionsSchema,
  type DatabaseTableOutputOptions,
} from "./database-table-output-options.js";

export type DatabaseOutput = {
  /** The Glue connection that stores the connection information for the target database. */
  glueConnectionName: string;
  databaseOptions: DatabaseTableOutputOptions;
  /** The output mode to write into the database. Currently supported option: NEW_TABLE. */
  databaseOutputMode?: DatabaseOutputMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseOutputSchema: Schema<DatabaseOutput> = s.object<DatabaseOutput>(
  {
    glueConnectionName: s.string(),
    databaseOptions: databaseTableOutputOptionsSchema,
    databaseOutputMode: s.optional(s.lazy(() => databaseOutputModeSchema)),
    _keysMap: {
      glueConnectionName: "GlueConnectionName",
      databaseOptions: "DatabaseOptions",
      databaseOutputMode: "DatabaseOutputMode",
    },
  },
  { additionalProperties: s.json() },
);
