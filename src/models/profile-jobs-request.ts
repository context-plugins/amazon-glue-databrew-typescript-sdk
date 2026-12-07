import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionModeAwsGlueDataBrewProfileJobsApiSchema,
  type EncryptionModeAwsGlueDataBrewProfileJobsApi,
} from "./encryption-mode-aws-glue-data-brew-profile-jobs-api.js";
import { jobSampleSchema, type JobSample } from "./job-sample.js";
import {
  logSubscriptionAwsGlueDataBrewProfileJobsApiSchema,
  type LogSubscriptionAwsGlueDataBrewProfileJobsApi,
} from "./log-subscription-aws-glue-data-brew-profile-jobs-api.js";
import { profileConfigurationSchema, type ProfileConfiguration } from "./profile-configuration.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { validationConfigurationSchema, type ValidationConfiguration } from "./validation-configuration.js";

export type ProfileJobsRequest = {
  /** The name of the dataset that this job is to act upon. */
  datasetName: string;
  /** The Amazon Resource Name (ARN) of an encryption key that is used to protect the job. */
  encryptionKeyArn?: string;
  /**
   * The encryption mode for the job, which can be one of the following: SSE-KMS - SSE-KMS -
   * Server-side encryption with KMS-managed keys. SSE-S3 - Server-side encryption with keys managed
   * by Amazon S3.
   */
  encryptionMode?: EncryptionModeAwsGlueDataBrewProfileJobsApi;
  /**
   * The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen
   * (-), period (.), and space.
   */
  name: string;
  /**
   * Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch
   * writes one log stream for each job run.
   */
  logSubscription?: LogSubscriptionAwsGlueDataBrewProfileJobsApi;
  /** The maximum number of nodes that DataBrew can use when the job processes data. */
  maxCapacity?: number;
  /** The maximum number of times to retry the job after a job run fails. */
  maxRetries?: number;
  outputLocation: S3Location;
  configuration?: ProfileConfiguration;
  /** List of validation configurations that are applied to the profile job. */
  validationConfigurations?: ValidationConfiguration[];
  /**
   * The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed
   * when DataBrew runs the job.
   */
  roleArn: string;
  /** Metadata tags to apply to this job. */
  tags?: Record<string, string>;
  /**
   * The job's timeout in minutes. A job that attempts to run longer than this timeout period ends
   * with a status of TIMEOUT.
   */
  timeout?: number;
  jobSample?: JobSample;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileJobsRequestSchema: Schema<ProfileJobsRequest> = s.object<ProfileJobsRequest>(
  {
    datasetName: s.string(),
    encryptionKeyArn: s.optional(s.string()),
    encryptionMode: s.optional(s.lazy(() => encryptionModeAwsGlueDataBrewProfileJobsApiSchema)),
    name: s.string(),
    logSubscription: s.optional(s.lazy(() => logSubscriptionAwsGlueDataBrewProfileJobsApiSchema)),
    maxCapacity: s.optional(s.int()),
    maxRetries: s.optional(s.int()),
    outputLocation: s3LocationSchema,
    configuration: s.optional(s.lazy(() => profileConfigurationSchema)),
    validationConfigurations: s.optional(s.array(s.lazy(() => validationConfigurationSchema))),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    timeout: s.optional(s.int()),
    jobSample: s.optional(s.lazy(() => jobSampleSchema)),
    _keysMap: {
      datasetName: "DatasetName",
      encryptionKeyArn: "EncryptionKeyArn",
      encryptionMode: "EncryptionMode",
      name: "Name",
      logSubscription: "LogSubscription",
      maxCapacity: "MaxCapacity",
      maxRetries: "MaxRetries",
      outputLocation: "OutputLocation",
      configuration: "Configuration",
      validationConfigurations: "ValidationConfigurations",
      roleArn: "RoleArn",
      tags: "Tags",
      timeout: "Timeout",
      jobSample: "JobSample",
    },
  },
  { additionalProperties: s.json() },
);
