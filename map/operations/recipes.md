<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recipes — operations

Accessor: `client.recipes` · Source: `src/resources/recipes.ts` · 7 operations · Request and error types: namespace `Recipes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteRecipeVersion

- **Signature**: `batchDeleteRecipeVersion(request: Recipes.BatchDeleteRecipeVersionRequest, options?: RequestOptions): ApiPromise<BatchDeleteRecipeVersionResponse, Recipes.BatchDeleteRecipeVersionError>`
- **Wire**: `POST /recipes/{Name}/batchDeleteRecipeVersion`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteRecipeVersionResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.BatchDeleteRecipeVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.BatchDeleteRecipeVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `RecipesBatchDeleteRecipeVersionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipesBatchDeleteRecipeVersionRequest` | `recipesBatchDeleteRecipeVersionRequestSchema` | `src/models/recipes-batch-delete-recipe-version-request.ts` |
| `BatchDeleteRecipeVersionResponse` | `batchDeleteRecipeVersionResponseSchema` | `src/models/batch-delete-recipe-version-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createRecipe

- **Signature**: `createRecipe(request?: Recipes.CreateRecipeRequest, options?: RequestOptions): ApiPromise<CreateRecipeResponse, Recipes.CreateRecipeError>`
- **Wire**: `POST /recipes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRecipeResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.CreateRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.CreateRecipeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RecipesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipesRequest` | `recipesRequestSchema` | `src/models/recipes-request.ts` |
| `CreateRecipeResponse` | `createRecipeResponseSchema` | `src/models/create-recipe-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRecipeVersion

- **Signature**: `deleteRecipeVersion(request: Recipes.DeleteRecipeVersionRequest, options?: RequestOptions): ApiPromise<DeleteRecipeVersionResponse, Recipes.DeleteRecipeVersionError>`
- **Wire**: `DELETE /recipes/{Name}/recipeVersion/{RecipeVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRecipeVersionResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.DeleteRecipeVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.DeleteRecipeVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `recipeVersion` | `path` | `RecipeVersion` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRecipeVersionResponse` | `deleteRecipeVersionResponseSchema` | `src/models/delete-recipe-version-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeRecipe

- **Signature**: `describeRecipe(request: Recipes.DescribeRecipeRequest, options?: RequestOptions): ApiPromise<DescribeRecipeResponse, Recipes.DescribeRecipeError>`
- **Wire**: `GET /recipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeRecipeResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.DescribeRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.DescribeRecipeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `recipeVersion` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeRecipeResponse` | `describeRecipeResponseSchema` | `src/models/describe-recipe-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listRecipes

- **Signature**: `listRecipes(request?: Recipes.ListRecipesRequest, options?: RequestOptions): ApiPromise<ListRecipesResponse, Recipes.ListRecipesError>`
- **Wire**: `GET /recipes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecipesResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.ListRecipesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.ListRecipesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `recipeVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecipesResponse` | `listRecipesResponseSchema` | `src/models/list-recipes-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### publishRecipe

- **Signature**: `publishRecipe(request: Recipes.PublishRecipeRequest, options?: RequestOptions): ApiPromise<PublishRecipeResponse, Recipes.PublishRecipeError>`
- **Wire**: `POST /recipes/{Name}/publishRecipe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PublishRecipeResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.PublishRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.PublishRecipeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `RecipesPublishRecipeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipesPublishRecipeRequest` | `recipesPublishRecipeRequestSchema` | `src/models/recipes-publish-recipe-request.ts` |
| `PublishRecipeResponse` | `publishRecipeResponseSchema` | `src/models/publish-recipe-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRecipe

- **Signature**: `updateRecipe(request: Recipes.UpdateRecipeRequest, options?: RequestOptions): ApiPromise<UpdateRecipeResponse, Recipes.UpdateRecipeError>`
- **Wire**: `PUT /recipes/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRecipeResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipes.UpdateRecipeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipes.UpdateRecipeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `RecipesRequestUpdateRecipe` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecipesRequestUpdateRecipe` | `recipesRequestUpdateRecipeSchema` | `src/models/recipes-request-update-recipe.ts` |
| `UpdateRecipeResponse` | `updateRecipeResponseSchema` | `src/models/update-recipe-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

