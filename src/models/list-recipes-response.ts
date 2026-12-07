import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeSchema, type Recipe } from "./recipe.js";

export type ListRecipesResponse = {
  /** A list of recipes that are defined. */
  recipes: Recipe[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecipesResponseSchema: Schema<ListRecipesResponse> = s.object<ListRecipesResponse>(
  {
    recipes: s.array(s.lazy(() => recipeSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      recipes: "Recipes",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
