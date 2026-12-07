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
  createProfileJobResponseSchema,
  type CreateProfileJobResponse,
} from "../models/create-profile-job-response.js";
import {
  profileJobsRequestUpdateProfileJobSchema,
  type ProfileJobsRequestUpdateProfileJob,
} from "../models/profile-jobs-request-update-profile-job.js";
import { profileJobsRequestSchema, type ProfileJobsRequest } from "../models/profile-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateProfileJobResponseSchema,
  type UpdateProfileJobResponse,
} from "../models/update-profile-job-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ProfileJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Profile Job
   *
   * @remarks
   * Creates a new job to analyze a dataset and create its data profile.
   *
   * @returns Success
   *
   * @throws {@link ProfileJobs.CreateProfileJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProfileJob(
    request: ProfileJobs.CreateProfileJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateProfileJobResponse, ProfileJobs.CreateProfileJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profileJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profileJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProfileJobResponseSchema },
        errorFactory: ProfileJobs.CreateProfileJobError,
      },
      options,
    );
  }

  /**
   * Update Profile Job
   *
   * @remarks
   * Modifies the definition of an existing profile job.
   *
   * @returns Success
   *
   * @throws {@link ProfileJobs.UpdateProfileJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProfileJob(
    request: ProfileJobs.UpdateProfileJobRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProfileJobResponse, ProfileJobs.UpdateProfileJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/profileJobs/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profileJobsRequestUpdateProfileJobSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProfileJobResponseSchema },
        errorFactory: ProfileJobs.UpdateProfileJobError,
      },
      options,
    );
  }
}

export namespace ProfileJobs {
  export type CreateProfileJobRequest = {
    body?: ProfileJobsRequest;
  };

  export class CreateProfileJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfileJobError> = [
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

  export type UpdateProfileJobRequest = {
    /** The name of the job to be updated. */
    name: string;
    body?: ProfileJobsRequestUpdateProfileJob;
  };

  export class UpdateProfileJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfileJobError> = [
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
