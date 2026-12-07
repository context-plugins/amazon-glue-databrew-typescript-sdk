<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProfileJobs — operations

Accessor: `client.profileJobs` · Source: `src/resources/profile-jobs.ts` · 2 operations · Request and error types: namespace `ProfileJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProfileJob

- **Signature**: `createProfileJob(request?: ProfileJobs.CreateProfileJobRequest, options?: RequestOptions): ApiPromise<CreateProfileJobResponse, ProfileJobs.CreateProfileJobError>`
- **Wire**: `POST /profileJobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProfileJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `ProfileJobs.CreateProfileJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileJobs.CreateProfileJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProfileJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileJobsRequest` | `profileJobsRequestSchema` | `src/models/profile-jobs-request.ts` |
| `CreateProfileJobResponse` | `createProfileJobResponseSchema` | `src/models/create-profile-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProfileJob

- **Signature**: `updateProfileJob(request: ProfileJobs.UpdateProfileJobRequest, options?: RequestOptions): ApiPromise<UpdateProfileJobResponse, ProfileJobs.UpdateProfileJobError>`
- **Wire**: `PUT /profileJobs/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProfileJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `ProfileJobs.UpdateProfileJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileJobs.UpdateProfileJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `ProfileJobsRequestUpdateProfileJob` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileJobsRequestUpdateProfileJob` | `profileJobsRequestUpdateProfileJobSchema` | `src/models/profile-jobs-request-update-profile-job.ts` |
| `UpdateProfileJobResponse` | `updateProfileJobResponseSchema` | `src/models/update-profile-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

