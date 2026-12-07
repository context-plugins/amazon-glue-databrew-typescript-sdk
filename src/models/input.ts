import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataCatalogInputDefinitionSchema,
  type DataCatalogInputDefinition,
} from "./data-catalog-input-definition.js";
import { databaseInputDefinitionSchema, type DatabaseInputDefinition } from "./database-input-definition.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type Input = {
  s3InputDefinition?: S3Location;
  dataCatalogInputDefinition?: DataCatalogInputDefinition;
  databaseInputDefinition?: DatabaseInputDefinition;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSchema: Schema<Input> = s.object<Input>(
  {
    s3InputDefinition: s.optional(s.lazy(() => s3LocationSchema)),
    dataCatalogInputDefinition: s.optional(s.lazy(() => dataCatalogInputDefinitionSchema)),
    databaseInputDefinition: s.optional(s.lazy(() => databaseInputDefinitionSchema)),
    metadata: s.optional(s.lazy(() => metadataSchema)),
    _keysMap: {
      s3InputDefinition: "S3InputDefinition",
      dataCatalogInputDefinition: "DataCatalogInputDefinition",
      databaseInputDefinition: "DatabaseInputDefinition",
      metadata: "Metadata",
    },
  },
  { additionalProperties: s.json() },
);
