import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipesPublishRecipeRequest = {
  /** A description of the recipe to be published, for this version of the recipe. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipesPublishRecipeRequestSchema: Schema<RecipesPublishRecipeRequest> =
  s.object<RecipesPublishRecipeRequest>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
