import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsGlueDataBrewProjectsApiSchema,
  type TypeAwsGlueDataBrewProjectsApi,
} from "./type-aws-glue-data-brew-projects-api.js";

export type Sample = {
  /** The number of rows in the sample. */
  size?: number;
  /** The way in which DataBrew obtains rows from a dataset. */
  type: TypeAwsGlueDataBrewProjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sampleSchema: Schema<Sample> = s.object<Sample>(
  {
    size: s.optional(s.int()),
    type: typeAwsGlueDataBrewProjectsApiSchema,
    _keysMap: {
      size: "Size",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
