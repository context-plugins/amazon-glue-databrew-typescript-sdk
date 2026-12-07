import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type S3TableOutputOptions = {
  location: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3TableOutputOptionsSchema: Schema<S3TableOutputOptions> = s.object<S3TableOutputOptions>(
  {
    location: s3LocationSchema,
    _keysMap: {
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
