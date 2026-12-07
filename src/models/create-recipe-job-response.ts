import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRecipeJobResponse = {
  /** The name of the job that you created. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRecipeJobResponseSchema: Schema<CreateRecipeJobResponse> =
  s.object<CreateRecipeJobResponse>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
