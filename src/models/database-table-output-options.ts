import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type DatabaseTableOutputOptions = {
  tempDirectory?: S3Location;
  /** A prefix for the name of a table DataBrew will create in the database. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseTableOutputOptionsSchema: Schema<DatabaseTableOutputOptions> =
  s.object<DatabaseTableOutputOptions>(
    {
      tempDirectory: s.optional(s.lazy(() => s3LocationSchema)),
      tableName: s.string(),
      _keysMap: {
        tempDirectory: "TempDirectory",
        tableName: "TableName",
      },
    },
    { additionalProperties: s.json() },
  );
