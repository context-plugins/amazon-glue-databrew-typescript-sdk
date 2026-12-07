import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProjectResponse = {
  /** The name of the project that you created. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProjectResponseSchema: Schema<CreateProjectResponse> = s.object<CreateProjectResponse>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
