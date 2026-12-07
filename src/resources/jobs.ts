import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { deleteJobResponseSchema, type DeleteJobResponse } from "../models/delete-job-response.js";
import { describeJobResponseSchema, type DescribeJobResponse } from "../models/describe-job-response.js";
import {
  describeJobRunResponseSchema,
  type DescribeJobRunResponse,
} from "../models/describe-job-run-response.js";
import { listJobRunsResponseSchema, type ListJobRunsResponse } from "../models/list-job-runs-response.js";
import { listJobsResponseSchema, type ListJobsResponse } from "../models/list-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startJobRunResponseSchema, type StartJobRunResponse } from "../models/start-job-run-response.js";
import { stopJobRunResponseSchema, type StopJobRunResponse } from "../models/stop-job-run-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Job
   *
   * @remarks
   * Deletes the specified DataBrew job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DeleteJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteJob(
    request: Jobs.DeleteJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteJobResponse, Jobs.DeleteJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/jobs/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteJobResponseSchema },
        errorFactory: Jobs.DeleteJobError,
      },
      options,
    );
  }

  /**
   * Describe Job
   *
   * @remarks
   * Returns the definition of a specific DataBrew job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeJob(
    request: Jobs.DescribeJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobResponseSchema },
        errorFactory: Jobs.DescribeJobError,
      },
      options,
    );
  }

  /**
   * Describe Job Run
   *
   * @remarks
   * Represents one run of a DataBrew job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeJobRun(
    request: Jobs.DescribeJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobRunResponse, Jobs.DescribeJobRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{Name}/jobRun/{RunId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "RunId", value: request.runId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobRunResponseSchema },
        errorFactory: Jobs.DescribeJobRunError,
      },
      options,
    );
  }

  /**
   * List Job Runs
   *
   * @remarks
   * Lists all of the previous runs of a particular DataBrew job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobRunsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobRuns(
    request: Jobs.ListJobRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobRunsResponse, Jobs.ListJobRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{Name}/jobRuns"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobRunsResponseSchema },
        errorFactory: Jobs.ListJobRunsError,
      },
      options,
    );
  }

  /**
   * List Jobs
   *
   * @remarks
   * Lists all of the DataBrew jobs that are defined.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobs(
    request: Jobs.ListJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobsResponse, Jobs.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "datasetName", value: request.datasetName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "projectName", value: request.projectName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobsResponseSchema },
        errorFactory: Jobs.ListJobsError,
      },
      options,
    );
  }

  /**
   * Start Job Run
   *
   * @remarks
   * Runs a DataBrew job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startJobRun(
    request: Jobs.StartJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartJobRunResponse, Jobs.StartJobRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/jobs/{Name}/startJobRun"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startJobRunResponseSchema },
        errorFactory: Jobs.StartJobRunError,
      },
      options,
    );
  }

  /**
   * Stop Job Run
   *
   * @remarks
   * Stops a particular run of a job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StopJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopJobRun(
    request: Jobs.StopJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StopJobRunResponse, Jobs.StopJobRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/jobs/{Name}/jobRun/{RunId}/stopJobRun"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "RunId", value: request.runId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopJobRunResponseSchema },
        errorFactory: Jobs.StopJobRunError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type DeleteJobRequest = {
    /** The name of the job to be deleted. */
    name: string;
  };

  export class DeleteJobError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeJobRequest = {
    /** The name of the job to be described. */
    name: string;
  };

  export class DescribeJobError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeJobRunRequest = {
    /** The name of the job being processed during this run. */
    name: string;
    /** The unique identifier of the job run. */
    runId: string;
  };

  export class DescribeJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobRunError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListJobRunsRequest = {
    /** The name of the job. */
    name: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListJobRunsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobRunsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListJobsRequest = {
    /**
     * The name of a dataset. Using this parameter indicates to return only those jobs that act on
     * the specified dataset.
     */
    datasetName?: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /**
     * A token generated by DataBrew that specifies where to continue pagination if a previous
     * request was truncated. To get the next set of pages, pass in the NextToken value from the
     * response object of the previous page call.
     */
    nextToken?: string;
    /**
     * The name of a project. Using this parameter indicates to return only those jobs that are
     * associated with the specified project.
     */
    projectName?: string;
  };

  export class ListJobsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartJobRunRequest = {
    /** The name of the job to be run. */
    name: string;
  };

  export class StartJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartJobRunError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopJobRunRequest = {
    /** The name of the job to be stopped. */
    name: string;
    /** The ID of the job run to be stopped. */
    runId: string;
  };

  export class StopJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopJobRunError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
