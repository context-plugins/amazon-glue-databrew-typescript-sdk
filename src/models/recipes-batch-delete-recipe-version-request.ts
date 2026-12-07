import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipesBatchDeleteRecipeVersionRequest = {
  /**
   * An array of version identifiers, for the recipe versions to be deleted. You can specify numeric
   * versions (X.Y) or LATEST_WORKING. LATEST_PUBLISHED is not supported.
   */
  recipeVersions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipesBatchDeleteRecipeVersionRequestSchema: Schema<RecipesBatchDeleteRecipeVersionRequest> =
  s.object<RecipesBatchDeleteRecipeVersionRequest>(
    {
      recipeVersions: s.array(s.string()),
      _keysMap: {
        recipeVersions: "RecipeVersions",
      },
    },
    { additionalProperties: s.json() },
  );
