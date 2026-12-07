import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsGlueDataBrewRulesetsApiSchema,
  type TypeAwsGlueDataBrewRulesetsApi,
} from "./type-aws-glue-data-brew-rulesets-api.js";
import { unitSchema, type Unit } from "./unit.js";

export type Threshold = {
  /** The value of a threshold. */
  value: number;
  /**
   * The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule
   * to the threshold value.
   */
  type?: TypeAwsGlueDataBrewRulesetsApi;
  /**
   * Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for
   * validation.
   */
  unit?: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thresholdSchema: Schema<Threshold> = s.object<Threshold>(
  {
    value: s.float64(),
    type: s.optional(s.lazy(() => typeAwsGlueDataBrewRulesetsApiSchema)),
    unit: s.optional(s.lazy(() => unitSchema)),
    _keysMap: {
      value: "Value",
      type: "Type",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
