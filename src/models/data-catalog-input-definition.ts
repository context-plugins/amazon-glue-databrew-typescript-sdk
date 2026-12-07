import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type DataCatalogInputDefinition = {
  /**
   * The unique identifier of the Amazon Web Services account that holds the Data Catalog that
   * stores the data.
   */
  catalogId?: string;
  /** The name of a database in the Data Catalog. */
  databaseName: string;
  /**
   * The name of a database table in the Data Catalog. This table corresponds to a DataBrew dataset.
   */
  tableName: string;
  tempDirectory?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCatalogInputDefinitionSchema: Schema<DataCatalogInputDefinition> =
  s.object<DataCatalogInputDefinition>(
    {
      catalogId: s.optional(s.string()),
      databaseName: s.string(),
      tableName: s.string(),
      tempDirectory: s.optional(s.lazy(() => s3LocationSchema)),
      _keysMap: {
        catalogId: "CatalogId",
        databaseName: "DatabaseName",
        tableName: "TableName",
        tempDirectory: "TempDirectory",
      },
    },
    { additionalProperties: s.json() },
  );
