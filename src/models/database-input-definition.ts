import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type DatabaseInputDefinition = {
  /** The Glue Connection that stores the connection information for the target database. */
  glueConnectionName: string;
  /** The table within the target database. */
  databaseTableName?: string;
  tempDirectory?: S3Location;
  /**
   * Custom SQL to run against the provided Glue connection. This SQL will be used as the input for
   * DataBrew projects and jobs.
   */
  queryString?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseInputDefinitionSchema: Schema<DatabaseInputDefinition> =
  s.object<DatabaseInputDefinition>(
    {
      glueConnectionName: s.string(),
      databaseTableName: s.optional(s.string()),
      tempDirectory: s.optional(s.lazy(() => s3LocationSchema)),
      queryString: s.optional(s.string()),
      _keysMap: {
        glueConnectionName: "GlueConnectionName",
        databaseTableName: "DatabaseTableName",
        tempDirectory: "TempDirectory",
        queryString: "QueryString",
      },
    },
    { additionalProperties: s.json() },
  );
