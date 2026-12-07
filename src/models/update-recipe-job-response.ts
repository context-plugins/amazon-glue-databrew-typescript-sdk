import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRecipeJobResponse = {
  /** The name of the job that you updated. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRecipeJobResponseSchema: Schema<UpdateRecipeJobResponse> =
  s.object<UpdateRecipeJobResponse>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
