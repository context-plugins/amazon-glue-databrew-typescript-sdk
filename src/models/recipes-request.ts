import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeStepSchema, type RecipeStep } from "./recipe-step.js";

export type RecipesRequest = {
  /** A description for the recipe. */
  description?: string;
  /**
   * A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-),
   * period (.), and space.
   */
  name: string;
  /**
   * An array containing the steps to be performed by the recipe. Each recipe step consists of one
   * recipe action and (optionally) an array of condition expressions.
   */
  steps: RecipeStep[];
  /** Metadata tags to apply to this recipe. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipesRequestSchema: Schema<RecipesRequest> = s.object<RecipesRequest>(
  {
    description: s.optional(s.string()),
    name: s.string(),
    steps: s.array(s.lazy(() => recipeStepSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      description: "Description",
      name: "Name",
      steps: "Steps",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
