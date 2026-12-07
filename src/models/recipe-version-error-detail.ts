import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecipeVersionErrorDetail = {
  /** The HTTP status code for the error. */
  errorCode?: string;
  /** The text of the error message. */
  errorMessage?: string;
  /** The identifier for the recipe version associated with this error. */
  recipeVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeVersionErrorDetailSchema: Schema<RecipeVersionErrorDetail> =
  s.object<RecipeVersionErrorDetail>(
    {
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      recipeVersion: s.optional(s.string()),
      _keysMap: {
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
        recipeVersion: "RecipeVersion",
      },
    },
    { additionalProperties: s.json() },
  );
