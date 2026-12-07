import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRecipeVersionResponse = {
  /** The name of the recipe that was deleted. */
  name: string;
  /** The version of the recipe that was deleted. */
  recipeVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRecipeVersionResponseSchema: Schema<DeleteRecipeVersionResponse> =
  s.object<DeleteRecipeVersionResponse>(
    {
      name: s.string(),
      recipeVersion: s.string(),
      _keysMap: {
        name: "Name",
        recipeVersion: "RecipeVersion",
      },
    },
    { additionalProperties: s.json() },
  );
