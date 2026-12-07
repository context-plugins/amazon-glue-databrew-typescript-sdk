import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption mode for the job, which can be one of the following: SSE-KMS - SSE-KMS -
 * Server-side encryption with KMS-managed keys. SSE-S3 - Server-side encryption with keys managed
 * by Amazon S3.
 */
export const EncryptionModeAwsGlueDataBrewProfileJobsApi = {
  SseKms: "SSE-KMS",
  SseS3: "SSE-S3",
} as const;
export type EncryptionModeAwsGlueDataBrewProfileJobsApi =
  | (typeof EncryptionModeAwsGlueDataBrewProfileJobsApi)[keyof typeof EncryptionModeAwsGlueDataBrewProfileJobsApi]
  | (string & {});

export const encryptionModeAwsGlueDataBrewProfileJobsApiSchema: EnumSchema<EncryptionModeAwsGlueDataBrewProfileJobsApi> =
  s.enumOf<EncryptionModeAwsGlueDataBrewProfileJobsApi>(EncryptionModeAwsGlueDataBrewProfileJobsApi);
