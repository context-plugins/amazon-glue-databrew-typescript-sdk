<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rulesets — operations

Accessor: `client.rulesets` · Source: `src/resources/rulesets.ts` · 5 operations · Request and error types: namespace `Rulesets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-glue-databrew`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRuleset

- **Signature**: `createRuleset(request?: Rulesets.CreateRulesetRequest, options?: RequestOptions): ApiPromise<CreateRulesetResponse, Rulesets.CreateRulesetError>`
- **Wire**: `POST /rulesets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRulesetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Rulesets.CreateRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rulesets.CreateRulesetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RulesetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RulesetsRequest` | `rulesetsRequestSchema` | `src/models/rulesets-request.ts` |
| `CreateRulesetResponse` | `createRulesetResponseSchema` | `src/models/create-ruleset-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRuleset

- **Signature**: `deleteRuleset(request: Rulesets.DeleteRulesetRequest, options?: RequestOptions): ApiPromise<DeleteRulesetResponse, Rulesets.DeleteRulesetError>`
- **Wire**: `DELETE /rulesets/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRulesetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Rulesets.DeleteRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rulesets.DeleteRulesetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRulesetResponse` | `deleteRulesetResponseSchema` | `src/models/delete-ruleset-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeRuleset

- **Signature**: `describeRuleset(request: Rulesets.DescribeRulesetRequest, options?: RequestOptions): ApiPromise<DescribeRulesetResponse, Rulesets.DescribeRulesetError>`
- **Wire**: `GET /rulesets/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeRulesetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Rulesets.DescribeRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rulesets.DescribeRulesetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeRulesetResponse` | `describeRulesetResponseSchema` | `src/models/describe-ruleset-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listRulesets

- **Signature**: `listRulesets(request?: Rulesets.ListRulesetsRequest, options?: RequestOptions): ApiPromise<ListRulesetsResponse, Rulesets.ListRulesetsError>`
- **Wire**: `GET /rulesets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRulesetsResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Rulesets.ListRulesetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rulesets.ListRulesetsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetArn` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRulesetsResponse` | `listRulesetsResponseSchema` | `src/models/list-rulesets-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRuleset

- **Signature**: `updateRuleset(request: Rulesets.UpdateRulesetRequest, options?: RequestOptions): ApiPromise<UpdateRulesetResponse, Rulesets.UpdateRulesetError>`
- **Wire**: `PUT /rulesets/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRulesetResponse`
- **Error**: `AmazonGlueDatabrewError` with `kind: "api"`, an instance of `Rulesets.UpdateRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rulesets.UpdateRulesetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `RulesetsRequestUpdateRuleset` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RulesetsRequestUpdateRuleset` | `rulesetsRequestUpdateRulesetSchema` | `src/models/rulesets-request-update-ruleset.ts` |
| `UpdateRulesetResponse` | `updateRulesetResponseSchema` | `src/models/update-ruleset-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

