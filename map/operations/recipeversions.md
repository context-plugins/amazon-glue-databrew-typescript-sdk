<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recipeversions — operations

Accessor: `client.recipeversions` · Source: `src/resources/recipeversions.ts` · 2 operations · Request and error types: namespace `Recipeversions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRecipeVersion2

- **Signature**: `deleteRecipeVersion2(request: Recipeversions.DeleteRecipeVersion2Request, options?: RequestOptions): ApiPromise<DeleteRecipeVersionResponse, Recipeversions.DeleteRecipeVersion2Error>`
- **Wire**: `DELETE /recipes/{Name}/recipeVersion/{RecipeVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRecipeVersionResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipeversions.DeleteRecipeVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipeversions.DeleteRecipeVersion2Request` (2):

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

### listRecipeVersions

- **Signature**: `listRecipeVersions(request: Recipeversions.ListRecipeVersionsRequest, options?: RequestOptions): ApiPromise<ListRecipeVersionsResponse, Recipeversions.ListRecipeVersionsError>`
- **Wire**: `GET /recipeVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRecipeVersionsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Recipeversions.ListRecipeVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recipeversions.ListRecipeVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecipeVersionsResponse` | `listRecipeVersionsResponseSchema` | `src/models/list-recipe-versions-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

