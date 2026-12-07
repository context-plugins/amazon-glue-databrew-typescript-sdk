import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeSchema, type Recipe } from "./recipe.js";

export type ListRecipeVersionsResponse = {
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** A list of versions for the specified recipe. */
  recipes: Recipe[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecipeVersionsResponseSchema: Schema<ListRecipeVersionsResponse> =
  s.object<ListRecipeVersionsResponse>(
    {
      nextToken: s.optional(s.string()),
      recipes: s.array(s.lazy(() => recipeSchema)),
      _keysMap: {
        nextToken: "NextToken",
        recipes: "Recipes",
      },
    },
    { additionalProperties: s.json() },
  );
