<!-- Generated file — do not edit; regenerated with the SDK. -->

# Datasets — operations

Accessor: `client.datasets` · Source: `src/resources/datasets.ts` · 5 operations · Request and error types: namespace `Datasets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataset

- **Signature**: `createDataset(request?: Datasets.CreateDatasetRequest, options?: RequestOptions): ApiPromise<CreateDatasetResponse, Datasets.CreateDatasetError>`
- **Wire**: `POST /datasets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDatasetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Datasets.CreateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.CreateDatasetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DatasetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsRequest` | `datasetsRequestSchema` | `src/models/datasets-request.ts` |
| `CreateDatasetResponse` | `createDatasetResponseSchema` | `src/models/create-dataset-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDataset

- **Signature**: `deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError>`
- **Wire**: `DELETE /datasets/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDatasetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Datasets.DeleteDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DeleteDatasetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDatasetResponse` | `deleteDatasetResponseSchema` | `src/models/delete-dataset-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeDataset

- **Signature**: `describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError>`
- **Wire**: `GET /datasets/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDatasetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Datasets.DescribeDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DescribeDatasetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDatasetResponse` | `describeDatasetResponseSchema` | `src/models/describe-dataset-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDatasets

- **Signature**: `listDatasets(request?: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError>`
- **Wire**: `GET /datasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Datasets.ListDatasetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.ListDatasetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetsResponse` | `listDatasetsResponseSchema` | `src/models/list-datasets-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDataset

- **Signature**: `updateDataset(request: Datasets.UpdateDatasetRequest, options?: RequestOptions): ApiPromise<UpdateDatasetResponse, Datasets.UpdateDatasetError>`
- **Wire**: `PUT /datasets/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDatasetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Datasets.UpdateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.UpdateDatasetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `DatasetsRequestUpdateDataset` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsRequestUpdateDataset` | `datasetsRequestUpdateDatasetSchema` | `src/models/datasets-request-update-dataset.ts` |
| `UpdateDatasetResponse` | `updateDatasetResponseSchema` | `src/models/update-dataset-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

