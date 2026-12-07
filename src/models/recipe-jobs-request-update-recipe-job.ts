import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogOutputSchema, type DataCatalogOutput } from "./data-catalog-output.js";
import { databaseOutputSchema, type DatabaseOutput } from "./database-output.js";
import { encryptionModeSchema, type EncryptionMode } from "./encryption-mode.js";
import {
  logSubscriptionAwsGlueDataBrewProfileJobsApiSchema,
  type LogSubscriptionAwsGlueDataBrewProfileJobsApi,
} from "./log-subscription-aws-glue-data-brew-profile-jobs-api.js";
import { outputSchema, type Output } from "./output.js";

export type RecipeJobsRequestUpdateRecipeJob = {
  /** The Amazon Resource Name (ARN) of an encryption key that is used to protect the job. */
  encryptionKeyArn?: string;
  /**
   * The encryption mode for the job, which can be one of the following: SSE-KMS - Server-side
   * encryption with keys managed by KMS. SSE-S3 - Server-side encryption with keys managed by
   * Amazon S3.
   */
  encryptionMode?: EncryptionMode;
  /**
   * Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch
   * writes one log stream for each job run.
   */
  logSubscription?: LogSubscriptionAwsGlueDataBrewProfileJobsApi;
  /** The maximum number of nodes that DataBrew can consume when the job processes data. */
  maxCapacity?: number;
  /** The maximum number of times to retry the job after a job run fails. */
  maxRetries?: number;
  /** One or more artifacts that represent the output from running the job. */
  outputs?: Output[];
  /** One or more artifacts that represent the Glue Data Catalog output from running the job. */
  dataCatalogOutputs?: DataCatalogOutput[];
  /**
   * Represents a list of JDBC database output objects which defines the output destination for a
   * DataBrew recipe job to write into.
   */
  databaseOutputs?: DatabaseOutput[];
  /**
   * The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed
   * when DataBrew runs the job.
   */
  roleArn: string;
  /**
   * The job's timeout in minutes. A job that attempts to run longer than this timeout period ends
   * with a status of TIMEOUT.
   */
  timeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeJobsRequestUpdateRecipeJobSchema: Schema<RecipeJobsRequestUpdateRecipeJob> =
  s.object<RecipeJobsRequestUpdateRecipeJob>(
    {
      encryptionKeyArn: s.optional(s.string()),
      encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
      logSubscription: s.optional(s.lazy(() => logSubscriptionAwsGlueDataBrewProfileJobsApiSchema)),
      maxCapacity: s.optional(s.int()),
      maxRetries: s.optional(s.int()),
      outputs: s.optional(s.array(s.lazy(() => outputSchema))),
      dataCatalogOutputs: s.optional(s.array(s.lazy(() => dataCatalogOutputSchema))),
      databaseOutputs: s.optional(s.array(s.lazy(() => databaseOutputSchema))),
      roleArn: s.string(),
      timeout: s.optional(s.int()),
      _keysMap: {
        encryptionKeyArn: "EncryptionKeyArn",
        encryptionMode: "EncryptionMode",
        logSubscription: "LogSubscription",
        maxCapacity: "MaxCapacity",
        maxRetries: "MaxRetries",
        outputs: "Outputs",
        dataCatalogOutputs: "DataCatalogOutputs",
        databaseOutputs: "DatabaseOutputs",
        roleArn: "RoleArn",
        timeout: "Timeout",
      },
    },
    { additionalProperties: s.json() },
  );
