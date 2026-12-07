import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databaseTableOutputOptionsSchema,
  type DatabaseTableOutputOptions,
} from "./database-table-output-options.js";
import { s3TableOutputOptionsSchema, type S3TableOutputOptions } from "./s3-table-output-options.js";

export type DataCatalogOutput = {
  /**
   * The unique identifier of the Amazon Web Services account that holds the Data Catalog that
   * stores the data.
   */
  catalogId?: string;
  /** The name of a database in the Data Catalog. */
  databaseName: string;
  /** The name of a table in the Data Catalog. */
  tableName: string;
  s3Options?: S3TableOutputOptions;
  databaseOptions?: DatabaseTableOutputOptions;
  /**
   * A value that, if true, means that any data in the location specified for output is overwritten
   * with new output. Not supported with DatabaseOptions.
   */
  overwrite?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCatalogOutputSchema: Schema<DataCatalogOutput> = s.object<DataCatalogOutput>(
  {
    catalogId: s.optional(s.string()),
    databaseName: s.string(),
    tableName: s.string(),
    s3Options: s.optional(s.lazy(() => s3TableOutputOptionsSchema)),
    databaseOptions: s.optional(s.lazy(() => databaseTableOutputOptionsSchema)),
    overwrite: s.optional(s.boolean()),
    _keysMap: {
      catalogId: "CatalogId",
      databaseName: "DatabaseName",
      tableName: "TableName",
      s3Options: "S3Options",
      databaseOptions: "DatabaseOptions",
      overwrite: "Overwrite",
    },
  },
  { additionalProperties: s.json() },
);
