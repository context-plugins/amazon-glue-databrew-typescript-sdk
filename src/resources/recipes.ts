import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  batchDeleteRecipeVersionResponseSchema,
  type BatchDeleteRecipeVersionResponse,
} from "../models/batch-delete-recipe-version-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createRecipeResponseSchema, type CreateRecipeResponse } from "../models/create-recipe-response.js";
import {
  deleteRecipeVersionResponseSchema,
  type DeleteRecipeVersionResponse,
} from "../models/delete-recipe-version-response.js";
import {
  describeRecipeResponseSchema,
  type DescribeRecipeResponse,
} from "../models/describe-recipe-response.js";
import { listRecipesResponseSchema, type ListRecipesResponse } from "../models/list-recipes-response.js";
import {
  publishRecipeResponseSchema,
  type PublishRecipeResponse,
} from "../models/publish-recipe-response.js";
import {
  recipesBatchDeleteRecipeVersionRequestSchema,
  type RecipesBatchDeleteRecipeVersionRequest,
} from "../models/recipes-batch-delete-recipe-version-request.js";
import {
  recipesPublishRecipeRequestSchema,
  type RecipesPublishRecipeRequest,
} from "../models/recipes-publish-recipe-request.js";
import {
  recipesRequestUpdateRecipeSchema,
  type RecipesRequestUpdateRecipe,
} from "../models/recipes-request-update-recipe.js";
import { recipesRequestSchema, type RecipesRequest } from "../models/recipes-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { updateRecipeResponseSchema, type UpdateRecipeResponse } from "../models/update-recipe-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Recipes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Recipe Version
   *
   * @remarks
   * Deletes one or more versions of a recipe at a time. The entire request will be rejected if: The
   * recipe does not exist. There is an invalid version identifier in the list of versions. The
   * version list is empty. The version list size exceeds 50. The version list contains duplicate
   * entries. The request will complete successfully, but with partial failures, if: A version does
   * not exist. A version is being used by a job. You specify LATEST_WORKING, but it's being used by
   * a project. The version fails to be deleted. The LATEST_WORKING version will only be deleted if
   * the recipe has no other versions. If you try to delete LATEST_WORKING while other versions
   * exist (or if they can't be deleted), then LATEST_WORKING will be listed as partial failure in
   * the response.
   *
   * @returns Success
   *
   * @throws {@link Recipes.BatchDeleteRecipeVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteRecipeVersion(
    request: Recipes.BatchDeleteRecipeVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteRecipeVersionResponse, Recipes.BatchDeleteRecipeVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recipes/{Name}/batchDeleteRecipeVersion"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recipesBatchDeleteRecipeVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteRecipeVersionResponseSchema },
        errorFactory: Recipes.BatchDeleteRecipeVersionError,
      },
      options,
    );
  }

  /**
   * Create Recipe
   *
   * @remarks
   * Creates a new DataBrew recipe.
   *
   * @returns Success
   *
   * @throws {@link Recipes.CreateRecipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRecipe(
    request: Recipes.CreateRecipeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRecipeResponse, Recipes.CreateRecipeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recipes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => recipesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createRecipeResponseSchema },
        errorFactory: Recipes.CreateRecipeError,
      },
      options,
    );
  }

  /**
   * Delete Recipe Version
   *
   * @remarks
   * Deletes a single version of a DataBrew recipe.
   *
   * @returns Success
   *
   * @throws {@link Recipes.DeleteRecipeVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRecipeVersion(
    request: Recipes.DeleteRecipeVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRecipeVersionResponse, Recipes.DeleteRecipeVersionError> {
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
        errorFactory: Recipes.DeleteRecipeVersionError,
      },
      options,
    );
  }

  /**
   * Describe Recipe
   *
   * @remarks
   * Returns the definition of a specific DataBrew recipe corresponding to a particular version.
   *
   * @returns Success
   *
   * @throws {@link Recipes.DescribeRecipeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRecipe(
    request: Recipes.DescribeRecipeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeRecipeResponse, Recipes.DescribeRecipeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [{ name: "recipeVersion", value: request.recipeVersion, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeRecipeResponseSchema },
        errorFactory: Recipes.DescribeRecipeError,
      },
      options,
    );
  }

  /**
   * List Recipes
   *
   * @remarks
   * Lists all of the DataBrew recipes that are defined.
   *
   * @returns Success
   *
   * @throws {@link Recipes.ListRecipesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRecipes(
    request: Recipes.ListRecipesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRecipesResponse, Recipes.ListRecipesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recipes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "recipeVersion", value: request.recipeVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecipesResponseSchema },
        errorFactory: Recipes.ListRecipesError,
      },
      options,
    );
  }

  /**
   * Publish Recipe
   *
   * @remarks
   * Publishes a new version of a DataBrew recipe.
   *
   * @returns Success
   *
   * @throws {@link Recipes.PublishRecipeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  publishRecipe(
    request: Recipes.PublishRecipeRequest,
    options?: RequestOptions,
  ): ApiPromise<PublishRecipeResponse, Recipes.PublishRecipeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recipes/{Name}/publishRecipe"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recipesPublishRecipeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: publishRecipeResponseSchema },
        errorFactory: Recipes.PublishRecipeError,
      },
      options,
    );
  }

  /**
   * Update Recipe
   *
   * @remarks
   * Modifies the definition of the LATEST_WORKING version of a DataBrew recipe.
   *
   * @returns Success
   *
   * @throws {@link Recipes.UpdateRecipeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRecipe(
    request: Recipes.UpdateRecipeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRecipeResponse, Recipes.UpdateRecipeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/recipes/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => recipesRequestUpdateRecipeSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRecipeResponseSchema },
        errorFactory: Recipes.UpdateRecipeError,
      },
      options,
    );
  }
}

export namespace Recipes {
  export type BatchDeleteRecipeVersionRequest = {
    /** The name of the recipe whose versions are to be deleted. */
    name: string;
    body?: RecipesBatchDeleteRecipeVersionRequest;
  };

  export class BatchDeleteRecipeVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteRecipeVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateRecipeRequest = {
    body?: RecipesRequest;
  };

  export class CreateRecipeError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecipeError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteRecipeVersionRequest = {
    /** The name of the recipe. */
    name: string;
    /**
     * The version of the recipe to be deleted. You can specify a numeric versions (X.Y) or
     * LATEST_WORKING. LATEST_PUBLISHED is not supported.
     */
    recipeVersion: string;
  };

  export class DeleteRecipeVersionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecipeVersionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeRecipeRequest = {
    /** The name of the recipe to be described. */
    name: string;
    /**
     * The recipe version identifier. If this parameter isn't specified, then the latest published
     * version is returned.
     */
    recipeVersion?: string;
  };

  export class DescribeRecipeError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRecipeError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListRecipesRequest = {
    /** The maximum number of results to return in this request. */
    maxResults?: number;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
    /**
     * Return only those recipes with a version identifier of LATEST_WORKING or LATEST_PUBLISHED. If
     * RecipeVersion is omitted, ListRecipes returns all of the LATEST_PUBLISHED recipe versions.
     * Valid values: LATEST_WORKING | LATEST_PUBLISHED
     */
    recipeVersion?: string;
  };

  export class ListRecipesError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListRecipesError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PublishRecipeRequest = {
    /** The name of the recipe to be published. */
    name: string;
    body?: RecipesPublishRecipeRequest;
  };

  export class PublishRecipeError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PublishRecipeError> = [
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

  export type UpdateRecipeRequest = {
    /** The name of the recipe to be updated. */
    name: string;
    body?: RecipesRequestUpdateRecipe;
  };

  export class UpdateRecipeError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRecipeError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
