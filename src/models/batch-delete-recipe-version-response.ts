import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recipeVersionErrorDetailSchema,
  type RecipeVersionErrorDetail,
} from "./recipe-version-error-detail.js";

export type BatchDeleteRecipeVersionResponse = {
  /** The name of the recipe that was modified. */
  name: string;
  /** Errors, if any, that occurred while attempting to delete the recipe versions. */
  errors?: RecipeVersionErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteRecipeVersionResponseSchema: Schema<BatchDeleteRecipeVersionResponse> =
  s.object<BatchDeleteRecipeVersionResponse>(
    {
      name: s.string(),
      errors: s.optional(s.array(s.lazy(() => recipeVersionErrorDetailSchema))),
      _keysMap: {
        name: "Name",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
