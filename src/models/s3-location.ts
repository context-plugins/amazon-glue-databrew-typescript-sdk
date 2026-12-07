import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** The Amazon S3 bucket name. */
  bucket: string;
  /** The unique name of the object in the bucket. */
  key?: string;
  /** The Amazon Web Services account ID of the bucket owner. */
  bucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucket: s.string(),
    key: s.optional(s.string()),
    bucketOwner: s.optional(s.string()),
    _keysMap: {
      bucket: "Bucket",
      key: "Key",
      bucketOwner: "BucketOwner",
    },
  },
  { additionalProperties: s.json() },
);
