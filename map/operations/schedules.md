<!-- Generated file — do not edit; regenerated with the SDK. -->

# Schedules — operations

Accessor: `client.schedules` · Source: `src/resources/schedules.ts` · 5 operations · Request and error types: namespace `Schedules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSchedule

- **Signature**: `createSchedule(request?: Schedules.CreateScheduleRequest, options?: RequestOptions): ApiPromise<CreateScheduleResponse, Schedules.CreateScheduleError>`
- **Wire**: `POST /schedules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateScheduleResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Schedules.CreateScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.CreateScheduleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SchedulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchedulesRequest` | `schedulesRequestSchema` | `src/models/schedules-request.ts` |
| `CreateScheduleResponse` | `createScheduleResponseSchema` | `src/models/create-schedule-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSchedule

- **Signature**: `deleteSchedule(request: Schedules.DeleteScheduleRequest, options?: RequestOptions): ApiPromise<DeleteScheduleResponse, Schedules.DeleteScheduleError>`
- **Wire**: `DELETE /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteScheduleResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Schedules.DeleteScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.DeleteScheduleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteScheduleResponse` | `deleteScheduleResponseSchema` | `src/models/delete-schedule-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeSchedule

- **Signature**: `describeSchedule(request: Schedules.DescribeScheduleRequest, options?: RequestOptions): ApiPromise<DescribeScheduleResponse, Schedules.DescribeScheduleError>`
- **Wire**: `GET /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeScheduleResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Schedules.DescribeScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.DescribeScheduleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeScheduleResponse` | `describeScheduleResponseSchema` | `src/models/describe-schedule-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSchedules

- **Signature**: `listSchedules(request?: Schedules.ListSchedulesRequest, options?: RequestOptions): ApiPromise<ListSchedulesResponse, Schedules.ListSchedulesError>`
- **Wire**: `GET /schedules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSchedulesResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Schedules.ListSchedulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.ListSchedulesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobName` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSchedulesResponse` | `listSchedulesResponseSchema` | `src/models/list-schedules-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSchedule

- **Signature**: `updateSchedule(request: Schedules.UpdateScheduleRequest, options?: RequestOptions): ApiPromise<UpdateScheduleResponse, Schedules.UpdateScheduleError>`
- **Wire**: `PUT /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateScheduleResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Schedules.UpdateScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.UpdateScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `SchedulesRequestUpdateSchedule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchedulesRequestUpdateSchedule` | `schedulesRequestUpdateScheduleSchema` | `src/models/schedules-request-update-schedule.ts` |
| `UpdateScheduleResponse` | `updateScheduleResponseSchema` | `src/models/update-schedule-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

