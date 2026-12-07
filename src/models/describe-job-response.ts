import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogOutputSchema, type DataCatalogOutput } from "./data-catalog-output.js";
import { databaseOutputSchema, type DatabaseOutput } from "./database-output.js";
import { encryptionModeSchema, type EncryptionMode } from "./encryption-mode.js";
import { jobSampleSchema, type JobSample } from "./job-sample.js";
import { logSubscriptionSchema, type LogSubscription } from "./log-subscription.js";
import { outputSchema, type Output } from "./output.js";
import { profileConfigurationSchema, type ProfileConfiguration } from "./profile-configuration.js";
import { recipeReferenceSchema, type RecipeReference } from "./recipe-reference.js";
import {
  typeAwsGlueDataBrewJobsApiSchema,
  type TypeAwsGlueDataBrewJobsApi,
} from "./type-aws-glue-data-brew-jobs-api.js";
import { validationConfigurationSchema, type ValidationConfiguration } from "./validation-configuration.js";

export type DescribeJobResponse = {
  /** The date and time that the job was created. */
  createDate?: Date;
  /** The identifier (user name) of the user associated with the creation of the job. */
  createdBy?: string;
  /** The dataset that the job acts upon. */
  datasetName?: string;
  /** The Amazon Resource Name (ARN) of an encryption key that is used to protect the job. */
  encryptionKeyArn?: string;
  /**
   * The encryption mode for the job, which can be one of the following: SSE-KMS - Server-side
   * encryption with keys managed by KMS. SSE-S3 - Server-side encryption with keys managed by
   * Amazon S3.
   */
  encryptionMode?: EncryptionMode;
  /** The name of the job. */
  name: string;
  /**
   * The job type, which must be one of the following: PROFILE - The job analyzes the dataset to
   * determine its size, data types, data distribution, and more. RECIPE - The job applies one or
   * more transformations to a dataset.
   */
  type?: TypeAwsGlueDataBrewJobsApi;
  /** The identifier (user name) of the user who last modified the job. */
  lastModifiedBy?: string;
  /** The date and time that the job was last modified. */
  lastModifiedDate?: Date;
  /** Indicates whether Amazon CloudWatch logging is enabled for this job. */
  logSubscription?: LogSubscription;
  /** The maximum number of compute nodes that DataBrew can consume when the job processes data. */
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
  /** The DataBrew project associated with this job. */
  projectName?: string;
  profileConfiguration?: ProfileConfiguration;
  /** List of validation configurations that are applied to the profile job. */
  validationConfigurations?: ValidationConfiguration[];
  recipeReference?: RecipeReference;
  /** The Amazon Resource Name (ARN) of the job. */
  resourceArn?: string;
  /**
   * The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the
   * job.
   */
  roleArn?: string;
  /** Metadata tags associated with this job. */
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

export const describeJobResponseSchema: Schema<DescribeJobResponse> = s.object<DescribeJobResponse>(
  {
    createDate: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    datasetName: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
    name: s.string(),
    type: s.optional(s.lazy(() => typeAwsGlueDataBrewJobsApiSchema)),
    lastModifiedBy: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    logSubscription: s.optional(s.lazy(() => logSubscriptionSchema)),
    maxCapacity: s.optional(s.int()),
    maxRetries: s.optional(s.int()),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    dataCatalogOutputs: s.optional(s.array(s.lazy(() => dataCatalogOutputSchema))),
    databaseOutputs: s.optional(s.array(s.lazy(() => databaseOutputSchema))),
    projectName: s.optional(s.string()),
    profileConfiguration: s.optional(s.lazy(() => profileConfigurationSchema)),
    validationConfigurations: s.optional(s.array(s.lazy(() => validationConfigurationSchema))),
    recipeReference: s.optional(s.lazy(() => recipeReferenceSchema)),
    resourceArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    timeout: s.optional(s.int()),
    jobSample: s.optional(s.lazy(() => jobSampleSchema)),
    _keysMap: {
      createDate: "CreateDate",
      createdBy: "CreatedBy",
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
      profileConfiguration: "ProfileConfiguration",
      validationConfigurations: "ValidationConfigurations",
      recipeReference: "RecipeReference",
      resourceArn: "ResourceArn",
      roleArn: "RoleArn",
      tags: "Tags",
      timeout: "Timeout",
      jobSample: "JobSample",
    },
  },
  { additionalProperties: s.json() },
);
