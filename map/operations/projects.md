<!-- Generated file — do not edit; regenerated with the SDK. -->

# Projects — operations

Accessor: `client.projects` · Source: `src/resources/projects.ts` · 7 operations · Request and error types: namespace `Projects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProject

- **Signature**: `createProject(request?: Projects.CreateProjectRequest, options?: RequestOptions): ApiPromise<CreateProjectResponse, Projects.CreateProjectError>`
- **Wire**: `POST /projects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProjectResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.CreateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.CreateProjectRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProjectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsRequest` | `projectsRequestSchema` | `src/models/projects-request.ts` |
| `CreateProjectResponse` | `createProjectResponseSchema` | `src/models/create-project-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteProject

- **Signature**: `deleteProject(request: Projects.DeleteProjectRequest, options?: RequestOptions): ApiPromise<DeleteProjectResponse, Projects.DeleteProjectError>`
- **Wire**: `DELETE /projects/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProjectResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.DeleteProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.DeleteProjectRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteProjectResponse` | `deleteProjectResponseSchema` | `src/models/delete-project-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeProject

- **Signature**: `describeProject(request: Projects.DescribeProjectRequest, options?: RequestOptions): ApiPromise<DescribeProjectResponse, Projects.DescribeProjectError>`
- **Wire**: `GET /projects/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeProjectResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.DescribeProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.DescribeProjectRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeProjectResponse` | `describeProjectResponseSchema` | `src/models/describe-project-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProjects

- **Signature**: `listProjects(request?: Projects.ListProjectsRequest, options?: RequestOptions): ApiPromise<ListProjectsResponse, Projects.ListProjectsError>`
- **Wire**: `GET /projects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProjectsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.ListProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.ListProjectsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProjectsResponse` | `listProjectsResponseSchema` | `src/models/list-projects-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### sendProjectSessionAction

- **Signature**: `sendProjectSessionAction(request: Projects.SendProjectSessionActionRequest, options?: RequestOptions): ApiPromise<SendProjectSessionActionResponse, Projects.SendProjectSessionActionError>`
- **Wire**: `PUT /projects/{Name}/sendProjectSessionAction`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendProjectSessionActionResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.SendProjectSessionActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.SendProjectSessionActionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `ProjectsSendProjectSessionActionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsSendProjectSessionActionRequest` | `projectsSendProjectSessionActionRequestSchema` | `src/models/projects-send-project-session-action-request.ts` |
| `SendProjectSessionActionResponse` | `sendProjectSessionActionResponseSchema` | `src/models/send-project-session-action-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startProjectSession

- **Signature**: `startProjectSession(request: Projects.StartProjectSessionRequest, options?: RequestOptions): ApiPromise<StartProjectSessionResponse, Projects.StartProjectSessionError>`
- **Wire**: `PUT /projects/{Name}/startProjectSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartProjectSessionResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.StartProjectSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.StartProjectSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `ProjectsStartProjectSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsStartProjectSessionRequest` | `projectsStartProjectSessionRequestSchema` | `src/models/projects-start-project-session-request.ts` |
| `StartProjectSessionResponse` | `startProjectSessionResponseSchema` | `src/models/start-project-session-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProject

- **Signature**: `updateProject(request: Projects.UpdateProjectRequest, options?: RequestOptions): ApiPromise<UpdateProjectResponse, Projects.UpdateProjectError>`
- **Wire**: `PUT /projects/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProjectResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Projects.UpdateProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Projects.UpdateProjectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `ProjectsRequestUpdateProject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsRequestUpdateProject` | `projectsRequestUpdateProjectSchema` | `src/models/projects-request-update-project.ts` |
| `UpdateProjectResponse` | `updateProjectResponseSchema` | `src/models/update-project-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

