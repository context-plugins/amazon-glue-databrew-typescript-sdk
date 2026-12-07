import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job type, which must be one of the following: PROFILE - The job analyzes the dataset to
 * determine its size, data types, data distribution, and more. RECIPE - The job applies one or more
 * transformations to a dataset.
 */
export const TypeAwsGlueDataBrewJobsApi = {
  Profile: "PROFILE",
  Recipe: "RECIPE",
} as const;
export type TypeAwsGlueDataBrewJobsApi =
  | (typeof TypeAwsGlueDataBrewJobsApi)[keyof typeof TypeAwsGlueDataBrewJobsApi]
  | (string & {});

export const typeAwsGlueDataBrewJobsApiSchema: EnumSchema<TypeAwsGlueDataBrewJobsApi> =
  s.enumOf<TypeAwsGlueDataBrewJobsApi>(TypeAwsGlueDataBrewJobsApi);
