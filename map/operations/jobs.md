<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 7 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteJob

- **Signature**: `deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise<DeleteJobResponse, Jobs.DeleteJobError>`
- **Wire**: `DELETE /jobs/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.DeleteJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DeleteJobRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteJobResponse` | `deleteJobResponseSchema` | `src/models/delete-job-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeJob

- **Signature**: `describeJob(request: Jobs.DescribeJobRequest, options?: RequestOptions): ApiPromise<DescribeJobResponse, Jobs.DescribeJobError>`
- **Wire**: `GET /jobs/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.DescribeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobResponse` | `describeJobResponseSchema` | `src/models/describe-job-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeJobRun

- **Signature**: `describeJobRun(request: Jobs.DescribeJobRunRequest, options?: RequestOptions): ApiPromise<DescribeJobRunResponse, Jobs.DescribeJobRunError>`
- **Wire**: `GET /jobs/{Name}/jobRun/{RunId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobRunResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.DescribeJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeJobRunRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `runId` | `path` | `RunId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobRunResponse` | `describeJobRunResponseSchema` | `src/models/describe-job-run-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listJobRuns

- **Signature**: `listJobRuns(request: Jobs.ListJobRunsRequest, options?: RequestOptions): ApiPromise<ListJobRunsResponse, Jobs.ListJobRunsError>`
- **Wire**: `GET /jobs/{Name}/jobRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobRunsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.ListJobRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobRunsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobRunsResponse` | `listJobRunsResponseSchema` | `src/models/list-job-runs-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listJobs

- **Signature**: `listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise<ListJobsResponse, Jobs.ListJobsError>`
- **Wire**: `GET /jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.ListJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetName` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `projectName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobsResponse` | `listJobsResponseSchema` | `src/models/list-jobs-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startJobRun

- **Signature**: `startJobRun(request: Jobs.StartJobRunRequest, options?: RequestOptions): ApiPromise<StartJobRunResponse, Jobs.StartJobRunError>`
- **Wire**: `POST /jobs/{Name}/startJobRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartJobRunResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.StartJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartJobRunRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartJobRunResponse` | `startJobRunResponseSchema` | `src/models/start-job-run-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopJobRun

- **Signature**: `stopJobRun(request: Jobs.StopJobRunRequest, options?: RequestOptions): ApiPromise<StopJobRunResponse, Jobs.StopJobRunError>`
- **Wire**: `POST /jobs/{Name}/jobRun/{RunId}/stopJobRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopJobRunResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Jobs.StopJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StopJobRunRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `runId` | `path` | `RunId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopJobRunResponse` | `stopJobRunResponseSchema` | `src/models/stop-job-run-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

