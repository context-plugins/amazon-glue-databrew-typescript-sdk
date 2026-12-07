<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecipeJobs — operations

Accessor: `client.recipeJobs` · Source: `src/resources/recipe-jobs.ts` · 2 operations · Request and error types: namespace `RecipeJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRecipeJob

- **Signature**: `createRecipeJob(request?: RecipeJobs.CreateRecipeJobRequest, options?: RequestOptions): ApiPromise<CreateRecipeJobResponse, RecipeJobs.CreateRecipeJobError>`
- **Wire**: `POST /recipeJobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRecipeJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `RecipeJobs.CreateRecipeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecipeJobs.CreateRecipeJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RecipeJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipeJobsRequest` | `recipeJobsRequestSchema` | `src/models/recipe-jobs-request.ts` |
| `CreateRecipeJobResponse` | `createRecipeJobResponseSchema` | `src/models/create-recipe-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRecipeJob

- **Signature**: `updateRecipeJob(request: RecipeJobs.UpdateRecipeJobRequest, options?: RequestOptions): ApiPromise<UpdateRecipeJobResponse, RecipeJobs.UpdateRecipeJobError>`
- **Wire**: `PUT /recipeJobs/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRecipeJobResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `RecipeJobs.UpdateRecipeJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecipeJobs.UpdateRecipeJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `RecipeJobsRequestUpdateRecipeJob` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipeJobsRequestUpdateRecipeJob` | `recipeJobsRequestUpdateRecipeJobSchema` | `src/models/recipe-jobs-request-update-recipe-job.ts` |
| `UpdateRecipeJobResponse` | `updateRecipeJobResponseSchema` | `src/models/update-recipe-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

