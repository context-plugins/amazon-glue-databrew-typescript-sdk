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
  createDatasetResponseSchema,
  type CreateDatasetResponse,
} from "../models/create-dataset-response.js";
import {
  datasetsRequestUpdateDatasetSchema,
  type DatasetsRequestUpdateDataset,
} from "../models/datasets-request-update-dataset.js";
import { datasetsRequestSchema, type DatasetsRequest } from "../models/datasets-request.js";
import {
  deleteDatasetResponseSchema,
  type DeleteDatasetResponse,
} from "../models/delete-dataset-response.js";
import {
  describeDatasetResponseSchema,
  type DescribeDatasetResponse,
} from "../models/describe-dataset-response.js";
import { listDatasetsResponseSchema, type ListDatasetsResponse } from "../models/list-datasets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateDatasetResponseSchema,
  type UpdateDatasetResponse,
} from "../models/update-dataset-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Datasets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataset
   *
   * @remarks
   * Creates a new DataBrew dataset.
   *
   * @returns Success
   *
   * @throws {@link Datasets.CreateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataset(
    request: Datasets.CreateDatasetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDatasetResponse, Datasets.CreateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => datasetsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDatasetResponseSchema },
        errorFactory: Datasets.CreateDatasetError,
      },
      options,
    );
  }

  /**
   * Delete Dataset
   *
   * @remarks
   * Deletes a dataset from DataBrew.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DeleteDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataset(
    request: Datasets.DeleteDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/datasets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDatasetResponseSchema },
        errorFactory: Datasets.DeleteDatasetError,
      },
      options,
    );
  }

  /**
   * Describe Dataset
   *
   * @remarks
   * Returns the definition of a specific DataBrew dataset.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DescribeDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDataset(
    request: Datasets.DescribeDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDatasetResponseSchema },
        errorFactory: Datasets.DescribeDatasetError,
      },
      options,
    );
  }

  /**
   * List Datasets
   *
   * @remarks
   * Lists all of the DataBrew datasets.
   *
   * @returns Success
   *
   * @throws {@link Datasets.ListDatasetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasets(
    request: Datasets.ListDatasetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetsResponseSchema },
        errorFactory: Datasets.ListDatasetsError,
      },
      options,
    );
  }

  /**
   * Update Dataset
   *
   * @remarks
   * Modifies the definition of an existing DataBrew dataset.
   *
   * @returns Success
   *
   * @throws {@link Datasets.UpdateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDataset(
    request: Datasets.UpdateDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDatasetResponse, Datasets.UpdateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/datasets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsRequestUpdateDatasetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDatasetResponseSchema },
        errorFactory: Datasets.UpdateDatasetError,
      },
      options,
    );
  }
}

export namespace Datasets {
  export type CreateDatasetRequest = {
    body?: DatasetsRequest;
  };

  export class CreateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteDatasetRequest = {
    /** The name of the dataset to be deleted. */
    name: string;
  };

  export class DeleteDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeDatasetRequest = {
    /** The name of the dataset to be described. */
    name: string;
  };

  export class DescribeDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDatasetsRequest = {
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListDatasetsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateDatasetRequest = {
    /** The name of the dataset to be updated. */
    name: string;
    body?: DatasetsRequestUpdateDataset;
  };

  export class UpdateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasetError> = [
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
