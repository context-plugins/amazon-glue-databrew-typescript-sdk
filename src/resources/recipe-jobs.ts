import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createRecipeJobResponseSchema,
  type CreateRecipeJobResponse,
} from "../models/create-recipe-job-response.js";
import {
  recipeJobsRequestUpdateRecipeJobSchema,
  type RecipeJobsRequestUpdateRecipeJob,
} from "../models/recipe-jobs-request-update-recipe-job.js";
import { recipeJobsRequestSchema, type RecipeJobsRequest } from "../models/recipe-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateRecipeJobResponseSchema,
  type UpdateRecipeJobResponse,
} from "../models/update-recipe-job-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class RecipeJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Recipe Job
   *
   * @remarks
   * Creates a new job to transform input data, using steps defined in an existing Glue DataBrew
   * recipe
   *
   * @returns Success
   *
   * @throws {@link RecipeJobs.CreateRecipeJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRecipeJob(
    request: RecipeJobs.CreateRecipeJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRecipeJobResponse, RecipeJobs.CreateRecipeJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recipeJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recipeJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRecipeJobResponseSchema },
        errorFactory: RecipeJobs.CreateRecipeJobError,
      },
      options,
    );
  }

  /**
   * Update Recipe Job
   *
   * @remarks
   * Modifies the definition of an existing DataBrew recipe job.
   *
   * @returns Success
   *
   * @throws {@link RecipeJobs.UpdateRecipeJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRecipeJob(
    request: RecipeJobs.UpdateRecipeJobRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRecipeJobResponse, RecipeJobs.UpdateRecipeJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/recipeJobs/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recipeJobsRequestUpdateRecipeJobSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRecipeJobResponseSchema },
        errorFactory: RecipeJobs.UpdateRecipeJobError,
      },
      options,
    );
  }
}

export namespace RecipeJobs {
  export type CreateRecipeJobRequest = {
    body?: RecipeJobsRequest;
  };

  export class CreateRecipeJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecipeJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type UpdateRecipeJobRequest = {
    /** The name of the job to update. */
    name: string;
    body?: RecipeJobsRequestUpdateRecipeJob;
  };

  export class UpdateRecipeJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRecipeJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
