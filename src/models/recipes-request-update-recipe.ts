import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeStepSchema, type RecipeStep } from "./recipe-step.js";

export type RecipesRequestUpdateRecipe = {
  /** A description of the recipe. */
  description?: string;
  /**
   * One or more steps to be performed by the recipe. Each step consists of an action, and the
   * conditions under which the action should succeed.
   */
  steps?: RecipeStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipesRequestUpdateRecipeSchema: Schema<RecipesRequestUpdateRecipe> =
  s.object<RecipesRequestUpdateRecipe>(
    {
      description: s.optional(s.string()),
      steps: s.optional(s.array(s.lazy(() => recipeStepSchema))),
      _keysMap: {
        description: "Description",
        steps: "Steps",
      },
    },
    { additionalProperties: s.json() },
  );
