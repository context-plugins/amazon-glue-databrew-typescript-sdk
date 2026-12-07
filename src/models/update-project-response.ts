import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateProjectResponse = {
  /** The date and time that the project was last modified. */
  lastModifiedDate?: Date;
  /** The name of the project that you updated. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProjectResponseSchema: Schema<UpdateProjectResponse> = s.object<UpdateProjectResponse>(
  {
    lastModifiedDate: s.optional(s.dateTime()),
    name: s.string(),
    _keysMap: {
      lastModifiedDate: "LastModifiedDate",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
