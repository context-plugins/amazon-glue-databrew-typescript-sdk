import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConditionExpression = {
  /**
   * A specific condition to apply to a recipe action. For more information, see Recipe structure in
   * the Glue DataBrew Developer Guide.
   */
  condition: string;
  /** A value that the condition must evaluate to for the condition to succeed. */
  value?: string;
  /** A column to apply this condition to. */
  targetColumn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionExpressionSchema: Schema<ConditionExpression> = s.object<ConditionExpression>(
  {
    condition: s.string(),
    value: s.optional(s.string()),
    targetColumn: s.string(),
    _keysMap: {
      condition: "Condition",
      value: "Value",
      targetColumn: "TargetColumn",
    },
  },
  { additionalProperties: s.json() },
);
