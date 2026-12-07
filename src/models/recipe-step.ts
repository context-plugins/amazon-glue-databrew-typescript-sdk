import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionExpressionSchema, type ConditionExpression } from "./condition-expression.js";
import { recipeActionSchema, type RecipeAction } from "./recipe-action.js";

export type RecipeStep = {
  action: RecipeAction;
  /**
   * One or more conditions that must be met for the recipe step to succeed. All of the conditions
   * in the array must be met. In other words, all of the conditions must be combined using a
   * logical AND operation.
   */
  conditionExpressions?: ConditionExpression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeStepSchema: Schema<RecipeStep> = s.object<RecipeStep>(
  {
    action: recipeActionSchema,
    conditionExpressions: s.optional(s.array(s.lazy(() => conditionExpressionSchema))),
    _keysMap: {
      action: "Action",
      conditionExpressions: "ConditionExpressions",
    },
  },
  { additionalProperties: s.json() },
);
