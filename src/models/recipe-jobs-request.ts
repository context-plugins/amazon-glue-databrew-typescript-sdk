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
import { recipeReferenceSchema, type RecipeReference } from "./recipe-reference.js";

export type RecipeJobsRequest = {
  /** The name of the dataset that this job processes. */
  datasetName?: string;
  /** The Amazon Resource Name (ARN) of an encryption key that is used to protect the job. */
  encryptionKeyArn?: string;
  /**
   * The encryption mode for the job, which can be one of the following: SSE-KMS - Server-side
   * encryption with keys managed by KMS. SSE-S3 - Server-side encryption with keys managed by
   * Amazon S3.
   */
  encryptionMode?: EncryptionMode;
  /**
   * A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-),
   * period (.), and space.
   */
  name: string;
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
   * DataBrew recipe job to write to.
   */
  databaseOutputs?: DatabaseOutput[];
  /**
   * Either the name of an existing project, or a combination of a recipe and a dataset to associate
   * with the recipe.
   */
  projectName?: string;
  recipeReference?: RecipeReference;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeJobsRequestSchema: Schema<RecipeJobsRequest> = s.object<RecipeJobsRequest>(
  {
    datasetName: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
    name: s.string(),
    logSubscription: s.optional(s.lazy(() => logSubscriptionAwsGlueDataBrewProfileJobsApiSchema)),
    maxCapacity: s.optional(s.int()),
    maxRetries: s.optional(s.int()),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    dataCatalogOutputs: s.optional(s.array(s.lazy(() => dataCatalogOutputSchema))),
    databaseOutputs: s.optional(s.array(s.lazy(() => databaseOutputSchema))),
    projectName: s.optional(s.string()),
    recipeReference: s.optional(s.lazy(() => recipeReferenceSchema)),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    timeout: s.optional(s.int()),
    _keysMap: {
      datasetName: "DatasetName",
      encryptionKeyArn: "EncryptionKeyArn",
      encryptionMode: "EncryptionMode",
      name: "Name",
      logSubscription: "LogSubscription",
      maxCapacity: "MaxCapacity",
      maxRetries: "MaxRetries",
      outputs: "Outputs",
      dataCatalogOutputs: "DataCatalogOutputs",
      databaseOutputs: "DatabaseOutputs",
      projectName: "ProjectName",
      recipeReference: "RecipeReference",
      roleArn: "RoleArn",
      tags: "Tags",
      timeout: "Timeout",
    },
  },
  { additionalProperties: s.json() },
);
