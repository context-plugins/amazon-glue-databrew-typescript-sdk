import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCatalogOutputSchema, type DataCatalogOutput } from "./data-catalog-output.js";
import { databaseOutputSchema, type DatabaseOutput } from "./database-output.js";
import { jobSampleSchema, type JobSample } from "./job-sample.js";
import {
  logSubscriptionVariantUhmntvSchema,
  type LogSubscriptionVariantUhmntv,
} from "./log-subscription-variant-uhmntv.js";
import { outputSchema, type Output } from "./output.js";
import { profileConfigurationSchema, type ProfileConfiguration } from "./profile-configuration.js";
import { recipeReferenceSchema, type RecipeReference } from "./recipe-reference.js";
import { stateSchema, type State } from "./state.js";
import { validationConfigurationSchema, type ValidationConfiguration } from "./validation-configuration.js";

export type DescribeJobRunResponse = {
  /** The number of times that DataBrew has attempted to run the job. */
  attempt?: number;
  /** The date and time when the job completed processing. */
  completedOn?: Date;
  /** The name of the dataset for the job to process. */
  datasetName?: string;
  /** A message indicating an error (if any) that was encountered when the job ran. */
  errorMessage?: string;
  /** The amount of time, in seconds, during which the job run consumed resources. */
  executionTime?: number;
  /** The name of the job being processed during this run. */
  jobName: string;
  profileConfiguration?: ProfileConfiguration;
  /** List of validation configurations that are applied to the profile job. */
  validationConfigurations?: ValidationConfiguration[];
  /** The unique identifier of the job run. */
  runId?: string;
  /** The current state of the job run entity itself. */
  state?: State;
  /** The current status of Amazon CloudWatch logging for the job run. */
  logSubscription?: LogSubscriptionVariantUhmntv;
  /**
   * The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it
   * runs.
   */
  logGroupName?: string;
  /** One or more output artifacts from a job run. */
  outputs?: Output[];
  /** One or more artifacts that represent the Glue Data Catalog output from running the job. */
  dataCatalogOutputs?: DataCatalogOutput[];
  /**
   * Represents a list of JDBC database output objects which defines the output destination for a
   * DataBrew recipe job to write into.
   */
  databaseOutputs?: DatabaseOutput[];
  recipeReference?: RecipeReference;
  /** The Amazon Resource Name (ARN) of the user who started the job run. */
  startedBy?: string;
  /** The date and time when the job run began. */
  startedOn?: Date;
  jobSample?: JobSample;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeJobRunResponseSchema: Schema<DescribeJobRunResponse> = s.object<DescribeJobRunResponse>(
  {
    attempt: s.optional(s.int()),
    completedOn: s.optional(s.dateTime()),
    datasetName: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    executionTime: s.optional(s.int()),
    jobName: s.string(),
    profileConfiguration: s.optional(s.lazy(() => profileConfigurationSchema)),
    validationConfigurations: s.optional(s.array(s.lazy(() => validationConfigurationSchema))),
    runId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    logSubscription: s.optional(s.lazy(() => logSubscriptionVariantUhmntvSchema)),
    logGroupName: s.optional(s.string()),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    dataCatalogOutputs: s.optional(s.array(s.lazy(() => dataCatalogOutputSchema))),
    databaseOutputs: s.optional(s.array(s.lazy(() => databaseOutputSchema))),
    recipeReference: s.optional(s.lazy(() => recipeReferenceSchema)),
    startedBy: s.optional(s.string()),
    startedOn: s.optional(s.dateTime()),
    jobSample: s.optional(s.lazy(() => jobSampleSchema)),
    _keysMap: {
      attempt: "Attempt",
      completedOn: "CompletedOn",
      datasetName: "DatasetName",
      errorMessage: "ErrorMessage",
      executionTime: "ExecutionTime",
      jobName: "JobName",
      profileConfiguration: "ProfileConfiguration",
      validationConfigurations: "ValidationConfigurations",
      runId: "RunId",
      state: "State",
      logSubscription: "LogSubscription",
      logGroupName: "LogGroupName",
      outputs: "Outputs",
      dataCatalogOutputs: "DataCatalogOutputs",
      databaseOutputs: "DatabaseOutputs",
      recipeReference: "RecipeReference",
      startedBy: "StartedBy",
      startedOn: "StartedOn",
      jobSample: "JobSample",
    },
  },
  { additionalProperties: s.json() },
);
