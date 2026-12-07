import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipeAction = {
  /** The name of a valid DataBrew transformation to be performed on the data. */
  operation: string;
  /** Contextual parameters for the transformation. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeActionSchema: Schema<RecipeAction> = s.object<RecipeAction>(
  {
    operation: s.string(),
    parameters: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      operation: "Operation",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
