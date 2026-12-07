import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogOutputSchema, type DataCatalogOutput } from "./data-catalog-output.js";
import { databaseOutputSchema, type DatabaseOutput } from "./database-output.js";
import { encryptionModeSchema, type EncryptionMode } from "./encryption-mode.js";
import { jobSampleSchema, type JobSample } from "./job-sample.js";
import { logSubscriptionJobSchema, type LogSubscriptionJob } from "./log-subscription-job.js";
import { outputSchema, type Output } from "./output.js";
import { recipeReferenceSchema, type RecipeReference } from "./recipe-reference.js";
import { typeJobSchema, type TypeJob } from "./type-job.js";
import { validationConfigurationSchema, type ValidationConfiguration } from "./validation-configuration.js";

export type Job = {
  /** The ID of the Amazon Web Services account that owns the job. */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the user who created the job. */
  createdBy?: string;
  /** The date and time that the job was created. */
  createDate?: Date;
  /** A dataset that the job is to process. */
  datasetName?: string;
  /**
   * The Amazon Resource Name (ARN) of an encryption key that is used to protect the job output. For
   * more information, see Encrypting data written by DataBrew jobs
   */
  encryptionKeyArn?: string;
  /**
   * The encryption mode for the job, which can be one of the following: SSE-KMS - Server-side
   * encryption with keys managed by KMS. SSE-S3 - Server-side encryption with keys managed by
   * Amazon S3.
   */
  encryptionMode?: EncryptionMode;
  /** The unique name of the job. */
  name: string;
  /**
   * The job type of the job, which must be one of the following: PROFILE - A job to analyze a
   * dataset, to determine its size, data types, data distribution, and more. RECIPE - A job to
   * apply one or more transformations to a dataset.
   */
  type?: TypeJob;
  /** The Amazon Resource Name (ARN) of the user who last modified the job. */
  lastModifiedBy?: string;
  /** The modification date and time of the job. */
  lastModifiedDate?: Date;
  /** The current status of Amazon CloudWatch logging for the job. */
  logSubscription?: LogSubscriptionJob;
  /** The maximum number of nodes that can be consumed when the job processes data. */
  maxCapacity?: number;
  /** The maximum number of times to retry the job after a job run fails. */
  maxRetries?: number;
  /** One or more artifacts that represent output from running the job. */
  outputs?: Output[];
  /** One or more artifacts that represent the Glue Data Catalog output from running the job. */
  dataCatalogOutputs?: DataCatalogOutput[];
  /**
   * Represents a list of JDBC database output objects which defines the output destination for a
   * DataBrew recipe job to write into.
   */
  databaseOutputs?: DatabaseOutput[];
  /** The name of the project that the job is associated with. */
  projectName?: string;
  recipeReference?: RecipeReference;
  /** The unique Amazon Resource Name (ARN) for the job. */
  resourceArn?: string;
  /** The Amazon Resource Name (ARN) of the role to be assumed for this job. */
  roleArn?: string;
  /**
   * The job's timeout in minutes. A job that attempts to run longer than this timeout period ends
   * with a status of TIMEOUT.
   */
  timeout?: number;
  /** Metadata tags that have been applied to the job. */
  tags?: Record<string, string>;
  jobSample?: JobSample;
  /** List of validation configurations that are applied to the profile job. */
  validationConfigurations?: ValidationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    accountId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    datasetName: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
    name: s.string(),
    type: s.optional(s.lazy(() => typeJobSchema)),
    lastModifiedBy: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    logSubscription: s.optional(s.lazy(() => logSubscriptionJobSchema)),
    maxCapacity: s.optional(s.int()),
    maxRetries: s.optional(s.int()),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    dataCatalogOutputs: s.optional(s.array(s.lazy(() => dataCatalogOutputSchema))),
    databaseOutputs: s.optional(s.array(s.lazy(() => databaseOutputSchema))),
    projectName: s.optional(s.string()),
    recipeReference: s.optional(s.lazy(() => recipeReferenceSchema)),
    resourceArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    timeout: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    jobSample: s.optional(s.lazy(() => jobSampleSchema)),
    validationConfigurations: s.optional(s.array(s.lazy(() => validationConfigurationSchema))),
    _keysMap: {
      accountId: "AccountId",
      createdBy: "CreatedBy",
      createDate: "CreateDate",
      datasetName: "DatasetName",
      encryptionKeyArn: "EncryptionKeyArn",
      encryptionMode: "EncryptionMode",
      name: "Name",
      type: "Type",
      lastModifiedBy: "LastModifiedBy",
      lastModifiedDate: "LastModifiedDate",
      logSubscription: "LogSubscription",
      maxCapacity: "MaxCapacity",
      maxRetries: "MaxRetries",
      outputs: "Outputs",
      dataCatalogOutputs: "DataCatalogOutputs",
      databaseOutputs: "DatabaseOutputs",
      projectName: "ProjectName",
      recipeReference: "RecipeReference",
      resourceArn: "ResourceArn",
      roleArn: "RoleArn",
      timeout: "Timeout",
      tags: "Tags",
      jobSample: "JobSample",
      validationConfigurations: "ValidationConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
