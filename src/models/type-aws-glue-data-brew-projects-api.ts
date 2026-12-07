import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The way in which DataBrew obtains rows from a dataset. */
export const TypeAwsGlueDataBrewProjectsApi = {
  FirstN: "FIRST_N",
  LastN: "LAST_N",
  Random: "RANDOM",
} as const;
export type TypeAwsGlueDataBrewProjectsApi =
  | (typeof TypeAwsGlueDataBrewProjectsApi)[keyof typeof TypeAwsGlueDataBrewProjectsApi]
  | (string & {});

export const typeAwsGlueDataBrewProjectsApiSchema: EnumSchema<TypeAwsGlueDataBrewProjectsApi> =
  s.enumOf<TypeAwsGlueDataBrewProjectsApi>(TypeAwsGlueDataBrewProjectsApi);
