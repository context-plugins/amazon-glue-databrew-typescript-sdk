import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDatasetResponse = {
  /** The name of the dataset that you deleted. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDatasetResponseSchema: Schema<DeleteDatasetResponse> = s.object<DeleteDatasetResponse>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
