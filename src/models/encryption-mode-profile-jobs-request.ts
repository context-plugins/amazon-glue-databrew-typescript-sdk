import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption mode for the job, which can be one of the following: SSE-KMS - Server-side
 * encryption with keys managed by KMS. SSE-S3 - Server-side encryption with keys managed by Amazon
 * S3.
 */
export const EncryptionModeProfileJobsRequest = {
  SseKms: "SSE-KMS",
  SseS3: "SSE-S3",
} as const;
export type EncryptionModeProfileJobsRequest =
  | (typeof EncryptionModeProfileJobsRequest)[keyof typeof EncryptionModeProfileJobsRequest]
  | (string & {});

export const encryptionModeProfileJobsRequestSchema: EnumSchema<EncryptionModeProfileJobsRequest> =
  s.enumOf<EncryptionModeProfileJobsRequest>(EncryptionModeProfileJobsRequest);
