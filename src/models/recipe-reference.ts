import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipeReference = {
  /** The name of the recipe. */
  name: string;
  /** The identifier for the version for the recipe. */
  recipeVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeReferenceSchema: Schema<RecipeReference> = s.object<RecipeReference>(
  {
    name: s.string(),
    recipeVersion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      recipeVersion: "RecipeVersion",
    },
  },
  { additionalProperties: s.json() },
);
