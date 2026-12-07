import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule to
 * the threshold value.
 */
export const TypeAwsGlueDataBrewRulesetsApi = {
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
} as const;
export type TypeAwsGlueDataBrewRulesetsApi =
  | (typeof TypeAwsGlueDataBrewRulesetsApi)[keyof typeof TypeAwsGlueDataBrewRulesetsApi]
  | (string & {});

export const typeAwsGlueDataBrewRulesetsApiSchema: EnumSchema<TypeAwsGlueDataBrewRulesetsApi> =
  s.enumOf<TypeAwsGlueDataBrewRulesetsApi>(TypeAwsGlueDataBrewRulesetsApi);
