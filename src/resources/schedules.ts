import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createScheduleResponseSchema,
  type CreateScheduleResponse,
} from "../models/create-schedule-response.js";
import {
  deleteScheduleResponseSchema,
  type DeleteScheduleResponse,
} from "../models/delete-schedule-response.js";
import {
  describeScheduleResponseSchema,
  type DescribeScheduleResponse,
} from "../models/describe-schedule-response.js";
import {
  listSchedulesResponseSchema,
  type ListSchedulesResponse,
} from "../models/list-schedules-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  schedulesRequestUpdateScheduleSchema,
  type SchedulesRequestUpdateSchedule,
} from "../models/schedules-request-update-schedule.js";
import { schedulesRequestSchema, type SchedulesRequest } from "../models/schedules-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateScheduleResponseSchema,
  type UpdateScheduleResponse,
} from "../models/update-schedule-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Schedules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Schedule
   *
   * @remarks
   * Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and
   * time, or at regular intervals.
   *
   * @returns Success
   *
   * @throws {@link Schedules.CreateScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSchedule(
    request: Schedules.CreateScheduleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateScheduleResponse, Schedules.CreateScheduleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/schedules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => schedulesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createScheduleResponseSchema },
        errorFactory: Schedules.CreateScheduleError,
      },
      options,
    );
  }

  /**
   * Delete Schedule
   *
   * @remarks
   * Deletes the specified DataBrew schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.DeleteScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSchedule(
    request: Schedules.DeleteScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteScheduleResponse, Schedules.DeleteScheduleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteScheduleResponseSchema },
        errorFactory: Schedules.DeleteScheduleError,
      },
      options,
    );
  }

  /**
   * Describe Schedule
   *
   * @remarks
   * Returns the definition of a specific DataBrew schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.DescribeScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSchedule(
    request: Schedules.DescribeScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeScheduleResponse, Schedules.DescribeScheduleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeScheduleResponseSchema },
        errorFactory: Schedules.DescribeScheduleError,
      },
      options,
    );
  }

  /**
   * List Schedules
   *
   * @remarks
   * Lists the DataBrew schedules that are defined.
   *
   * @returns Success
   *
   * @throws {@link Schedules.ListSchedulesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSchedules(
    request: Schedules.ListSchedulesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSchedulesResponse, Schedules.ListSchedulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "jobName", value: request.jobName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSchedulesResponseSchema },
        errorFactory: Schedules.ListSchedulesError,
      },
      options,
    );
  }

  /**
   * Update Schedule
   *
   * @remarks
   * Modifies the definition of an existing DataBrew schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.UpdateScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSchedule(
    request: Schedules.UpdateScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateScheduleResponse, Schedules.UpdateScheduleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => schedulesRequestUpdateScheduleSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateScheduleResponseSchema },
        errorFactory: Schedules.UpdateScheduleError,
      },
      options,
    );
  }
}

export namespace Schedules {
  export type CreateScheduleRequest = {
    body?: SchedulesRequest;
  };

  export class CreateScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduleError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteScheduleRequest = {
    /** The name of the schedule to be deleted. */
    name: string;
  };

  export class DeleteScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduleError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeScheduleRequest = {
    /** The name of the schedule to be described. */
    name: string;
  };

  export class DescribeScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScheduleError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSchedulesRequest = {
    /** The name of the job that these schedules apply to. */
    jobName?: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListSchedulesError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListSchedulesError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateScheduleRequest = {
    /** The name of the schedule to update. */
    name: string;
    body?: SchedulesRequestUpdateSchedule;
  };

  export class UpdateScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduleError> = [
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
}
