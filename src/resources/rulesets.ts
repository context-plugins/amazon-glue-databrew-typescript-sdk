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
  createRulesetResponseSchema,
  type CreateRulesetResponse,
} from "../models/create-ruleset-response.js";
import {
  deleteRulesetResponseSchema,
  type DeleteRulesetResponse,
} from "../models/delete-ruleset-response.js";
import {
  describeRulesetResponseSchema,
  type DescribeRulesetResponse,
} from "../models/describe-ruleset-response.js";
import { listRulesetsResponseSchema, type ListRulesetsResponse } from "../models/list-rulesets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  rulesetsRequestUpdateRulesetSchema,
  type RulesetsRequestUpdateRuleset,
} from "../models/rulesets-request-update-ruleset.js";
import { rulesetsRequestSchema, type RulesetsRequest } from "../models/rulesets-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateRulesetResponseSchema,
  type UpdateRulesetResponse,
} from "../models/update-ruleset-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Rulesets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ruleset
   *
   * @remarks
   * Creates a new ruleset that can be used in a profile job to validate the data quality of a
   * dataset.
   *
   * @returns Success
   *
   * @throws {@link Rulesets.CreateRulesetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRuleset(
    request: Rulesets.CreateRulesetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRulesetResponse, Rulesets.CreateRulesetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/rulesets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => rulesetsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createRulesetResponseSchema },
        errorFactory: Rulesets.CreateRulesetError,
      },
      options,
    );
  }

  /**
   * Delete Ruleset
   *
   * @remarks
   * Deletes a ruleset.
   *
   * @returns Success
   *
   * @throws {@link Rulesets.DeleteRulesetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRuleset(
    request: Rulesets.DeleteRulesetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRulesetResponse, Rulesets.DeleteRulesetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/rulesets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRulesetResponseSchema },
        errorFactory: Rulesets.DeleteRulesetError,
      },
      options,
    );
  }

  /**
   * Describe Ruleset
   *
   * @remarks
   * Retrieves detailed information about the ruleset.
   *
   * @returns Success
   *
   * @throws {@link Rulesets.DescribeRulesetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRuleset(
    request: Rulesets.DescribeRulesetRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeRulesetResponse, Rulesets.DescribeRulesetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rulesets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeRulesetResponseSchema },
        errorFactory: Rulesets.DescribeRulesetError,
      },
      options,
    );
  }

  /**
   * List Rulesets
   *
   * @remarks
   * List all rulesets available in the current account or rulesets associated with a specific
   * resource (dataset).
   *
   * @returns Success
   *
   * @throws {@link Rulesets.ListRulesetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRulesets(
    request: Rulesets.ListRulesetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRulesetsResponse, Rulesets.ListRulesetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rulesets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetArn", value: request.targetArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRulesetsResponseSchema },
        errorFactory: Rulesets.ListRulesetsError,
      },
      options,
    );
  }

  /**
   * Update Ruleset
   *
   * @remarks
   * Updates specified ruleset.
   *
   * @returns Success
   *
   * @throws {@link Rulesets.UpdateRulesetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRuleset(
    request: Rulesets.UpdateRulesetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRulesetResponse, Rulesets.UpdateRulesetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/rulesets/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => rulesetsRequestUpdateRulesetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRulesetResponseSchema },
        errorFactory: Rulesets.UpdateRulesetError,
      },
      options,
    );
  }
}

export namespace Rulesets {
  export type CreateRulesetRequest = {
    body?: RulesetsRequest;
  };

  export class CreateRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRulesetError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteRulesetRequest = {
    /** The name of the ruleset to be deleted. */
    name: string;
  };

  export class DeleteRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRulesetError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeRulesetRequest = {
    /** The name of the ruleset to be described. */
    name: string;
  };

  export class DescribeRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRulesetError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListRulesetsRequest = {
    /**
     * The Amazon Resource Name (ARN) of a resource (dataset). Using this parameter indicates to
     * return only those rulesets that are associated with the specified resource.
     */
    targetArn?: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /**
     * A token generated by DataBrew that specifies where to continue pagination if a previous
     * request was truncated. To get the next set of pages, pass in the NextToken value from the
     * response object of the previous page call.
     */
    nextToken?: string;
  };

  export class ListRulesetsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRulesetsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateRulesetRequest = {
    /** The name of the ruleset to be updated. */
    name: string;
    body?: RulesetsRequestUpdateRuleset;
  };

  export class UpdateRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRulesetError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
