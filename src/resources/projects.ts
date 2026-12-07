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
  createProjectResponseSchema,
  type CreateProjectResponse,
} from "../models/create-project-response.js";
import {
  deleteProjectResponseSchema,
  type DeleteProjectResponse,
} from "../models/delete-project-response.js";
import {
  describeProjectResponseSchema,
  type DescribeProjectResponse,
} from "../models/describe-project-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listProjectsResponseSchema, type ListProjectsResponse } from "../models/list-projects-response.js";
import {
  projectsRequestUpdateProjectSchema,
  type ProjectsRequestUpdateProject,
} from "../models/projects-request-update-project.js";
import { projectsRequestSchema, type ProjectsRequest } from "../models/projects-request.js";
import {
  projectsSendProjectSessionActionRequestSchema,
  type ProjectsSendProjectSessionActionRequest,
} from "../models/projects-send-project-session-action-request.js";
import {
  projectsStartProjectSessionRequestSchema,
  type ProjectsStartProjectSessionRequest,
} from "../models/projects-start-project-session-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sendProjectSessionActionResponseSchema,
  type SendProjectSessionActionResponse,
} from "../models/send-project-session-action-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startProjectSessionResponseSchema,
  type StartProjectSessionResponse,
} from "../models/start-project-session-response.js";
import {
  updateProjectResponseSchema,
  type UpdateProjectResponse,
} from "../models/update-project-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Projects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Project
   *
   * @remarks
   * Creates a new DataBrew project.
   *
   * @returns Success
   *
   * @throws {@link Projects.CreateProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProject(
    request: Projects.CreateProjectRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateProjectResponse, Projects.CreateProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => projectsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createProjectResponseSchema },
        errorFactory: Projects.CreateProjectError,
      },
      options,
    );
  }

  /**
   * Delete Project
   *
   * @remarks
   * Deletes an existing DataBrew project.
   *
   * @returns Success
   *
   * @throws {@link Projects.DeleteProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProject(
    request: Projects.DeleteProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProjectResponse, Projects.DeleteProjectError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/projects/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteProjectResponseSchema },
        errorFactory: Projects.DeleteProjectError,
      },
      options,
    );
  }

  /**
   * Describe Project
   *
   * @remarks
   * Returns the definition of a specific DataBrew project.
   *
   * @returns Success
   *
   * @throws {@link Projects.DescribeProjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProject(
    request: Projects.DescribeProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeProjectResponse, Projects.DescribeProjectError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProjectResponseSchema },
        errorFactory: Projects.DescribeProjectError,
      },
      options,
    );
  }

  /**
   * List Projects
   *
   * @remarks
   * Lists all of the DataBrew projects that are defined.
   *
   * @returns Success
   *
   * @throws {@link Projects.ListProjectsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProjects(
    request: Projects.ListProjectsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProjectsResponse, Projects.ListProjectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProjectsResponseSchema },
        errorFactory: Projects.ListProjectsError,
      },
      options,
    );
  }

  /**
   * Send Project Session Action
   *
   * @remarks
   * Performs a recipe step within an interactive DataBrew session that's currently open.
   *
   * @returns Success
   *
   * @throws {@link Projects.SendProjectSessionActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendProjectSessionAction(
    request: Projects.SendProjectSessionActionRequest,
    options?: RequestOptions,
  ): ApiPromise<SendProjectSessionActionResponse, Projects.SendProjectSessionActionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/projects/{Name}/sendProjectSessionAction"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsSendProjectSessionActionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: sendProjectSessionActionResponseSchema },
        errorFactory: Projects.SendProjectSessionActionError,
      },
      options,
    );
  }

  /**
   * Start Project Session
   *
   * @remarks
   * Creates an interactive session, enabling you to manipulate data in a DataBrew project.
   *
   * @returns Success
   *
   * @throws {@link Projects.StartProjectSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startProjectSession(
    request: Projects.StartProjectSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartProjectSessionResponse, Projects.StartProjectSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/projects/{Name}/startProjectSession"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsStartProjectSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startProjectSessionResponseSchema },
        errorFactory: Projects.StartProjectSessionError,
      },
      options,
    );
  }

  /**
   * Update Project
   *
   * @remarks
   * Modifies the definition of an existing DataBrew project.
   *
   * @returns Success
   *
   * @throws {@link Projects.UpdateProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGlueDatabrewError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProject(
    request: Projects.UpdateProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProjectResponse, Projects.UpdateProjectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/projects/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsRequestUpdateProjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProjectResponseSchema },
        errorFactory: Projects.UpdateProjectError,
      },
      options,
    );
  }
}

export namespace Projects {
  export type CreateProjectRequest = {
    body?: ProjectsRequest;
  };

  export class CreateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProjectError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteProjectRequest = {
    /** The name of the project to be deleted. */
    name: string;
  };

  export class DeleteProjectError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProjectError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeProjectRequest = {
    /** The name of the project to be described. */
    name: string;
  };

  export class DescribeProjectError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProjectError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListProjectsRequest = {
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return in this request. */
    maxResults?: number;
  };

  export class ListProjectsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SendProjectSessionActionRequest = {
    /** The name of the project to apply the action to. */
    name: string;
    body?: ProjectsSendProjectSessionActionRequest;
  };

  export class SendProjectSessionActionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendProjectSessionActionError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartProjectSessionRequest = {
    /** The name of the project to act upon. */
    name: string;
    body?: ProjectsStartProjectSessionRequest;
  };

  export class StartProjectSessionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartProjectSessionError> = [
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

  export type UpdateProjectRequest = {
    /** The name of the project to be updated. */
    name: string;
    body?: ProjectsRequestUpdateProject;
  };

  export class UpdateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProjectError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
