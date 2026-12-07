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
  deleteRecipeVersionResponseSchema,
  type DeleteRecipeVersionResponse,
} from "../models/delete-recipe-version-response.js";
import {
  listRecipeVersionsResponseSchema,
  type ListRecipeVersionsResponse,
} from "../models/list-recipe-versions-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Recipeversions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Recipe Version
   *
   * @remarks
   * Deletes a single version of a DataBrew recipe.
   *
   * @returns Success
   *
   * @throws {@link Recipeversions.DeleteRecipeVersion2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRecipeVersion2(
    request: Recipeversions.DeleteRecipeVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteRecipeVersionResponse, Recipeversions.DeleteRecipeVersion2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/recipes/{Name}/recipeVersion/{RecipeVersion}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "RecipeVersion", value: request.recipeVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRecipeVersionResponseSchema },
        errorFactory: Recipeversions.DeleteRecipeVersion2Error,
      },
      options,
    );
  }

  /**
   * List Recipe Versions
   *
   * @remarks
   * Lists the versions of a particular DataBrew recipe, except for LATEST_WORKING.
   *
   * @returns Success
   *
   * @throws {@link Recipeversions.ListRecipeVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRecipeVersions(
    request: Recipeversions.ListRecipeVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRecipeVersionsResponse, Recipeversions.ListRecipeVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recipeVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "name", value: request.name, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecipeVersionsResponseSchema },
        errorFactory: Recipeversions.ListRecipeVersionsError,
      },
      options,
    );
  }
}

export namespace Recipeversions {
  export type DeleteRecipeVersion2Request = {
    /** The name of the recipe. */
    name: string;
    /**
     * The version of the recipe to be deleted. You can specify a numeric versions (X.Y) or
     * LATEST_WORKING. LATEST_PUBLISHED is not supported.
     */
    recipeVersion: string;
  };

  export class DeleteRecipeVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecipeVersion2Error> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListRecipeVersionsRequest = {
    /** The name of the recipe for which to return version information. */
    name: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListRecipeVersionsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListRecipeVersionsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
