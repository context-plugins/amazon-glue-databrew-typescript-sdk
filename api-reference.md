# Reference

> Source: [AmazonGlueDatabrewClient](src/client.ts)

## Datasets

> Source: [Datasets](src/resources/datasets.ts)

<details>
<summary><code>createDataset(request?: Datasets.CreateDatasetRequest, options?: RequestOptions): ApiPromise&lt;CreateDatasetResponse, Datasets.CreateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DataBrew dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.createDataset();
  // TODO: Handle 'response' of type CreateDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.CreateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.createDataset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatasetsRequest](src/models/datasets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.createDataset(request)`

- **OnSuccess**: <code>[CreateDatasetResponse](src/models/create-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.CreateDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.createDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDatasetResponse, Datasets.CreateDatasetError&gt;</code>, with `result.value` of type <code>[CreateDatasetResponse](src/models/create-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a dataset from DataBrew.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.deleteDataset({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DeleteDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.deleteDataset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the dataset to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.deleteDataset(request)`

- **OnSuccess**: <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DeleteDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.deleteDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code>, with `result.value` of type <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the definition of a specific DataBrew dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.describeDataset({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DescribeDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.describeDataset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the dataset to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.describeDataset(request)`

- **OnSuccess**: <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DescribeDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.describeDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code>, with `result.value` of type <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasets(request?: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the DataBrew datasets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.listDatasets();
  // TODO: Handle 'response' of type ListDatasetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.ListDatasetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.listDatasets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.listDatasets(request)`

- **OnSuccess**: <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: throws <code>[Datasets.ListDatasetsError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.listDatasets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code>, with `result.value` of type <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataset(request: Datasets.UpdateDatasetRequest, options?: RequestOptions): ApiPromise&lt;UpdateDatasetResponse, Datasets.UpdateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of an existing DataBrew dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.updateDataset({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.UpdateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.updateDataset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the dataset to be updated. |
| <code>body?</code> | <code>[DatasetsRequestUpdateDataset](src/models/datasets-request-update-dataset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.updateDataset(request)`

- **OnSuccess**: <code>[UpdateDatasetResponse](src/models/update-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.UpdateDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.updateDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDatasetResponse, Datasets.UpdateDatasetError&gt;</code>, with `result.value` of type <code>[UpdateDatasetResponse](src/models/update-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise&lt;DeleteJobResponse, Jobs.DeleteJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified DataBrew job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.deleteJob({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DeleteJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.deleteJob({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.deleteJob(request)`

- **OnSuccess**: <code>[DeleteJobResponse](src/models/delete-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.DeleteJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.deleteJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteJobResponse, Jobs.DeleteJobError&gt;</code>, with `result.value` of type <code>[DeleteJobResponse](src/models/delete-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJob(request: Jobs.DescribeJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobResponse, Jobs.DescribeJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the definition of a specific DataBrew job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeJob({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeJob({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeJob(request)`

- **OnSuccess**: <code>[DescribeJobResponse](src/models/describe-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobResponse, Jobs.DescribeJobError&gt;</code>, with `result.value` of type <code>[DescribeJobResponse](src/models/describe-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobRun(request: Jobs.DescribeJobRunRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobRunResponse, Jobs.DescribeJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents one run of a DataBrew job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeJobRun({
    name: "some example string",
    runId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .describeJobRun({ name: "some example string", runId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job being processed during this run. |
| <code>runId</code> | <code>string</code> | The unique identifier of the job run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeJobRun(request)`

- **OnSuccess**: <code>[DescribeJobRunResponse](src/models/describe-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeJobRunError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobRunResponse, Jobs.DescribeJobRunError&gt;</code>, with `result.value` of type <code>[DescribeJobRunResponse](src/models/describe-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobRuns(request: Jobs.ListJobRunsRequest, options?: RequestOptions): ApiPromise&lt;ListJobRunsResponse, Jobs.ListJobRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the previous runs of a particular DataBrew job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobRuns({ name: "some example string" });
  // TODO: Handle 'response' of type ListJobRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobRuns({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobRuns(request)`

- **OnSuccess**: <code>[ListJobRunsResponse](src/models/list-job-runs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobRunsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobRunsResponse, Jobs.ListJobRunsError&gt;</code>, with `result.value` of type <code>[ListJobRunsResponse](src/models/list-job-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request?: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the DataBrew jobs that are defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs();
  // TODO: Handle 'response' of type ListJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetName?</code> | <code>string</code> | The name of a dataset. Using this parameter indicates to return only those jobs that act on the specified dataset. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | A token generated by DataBrew that specifies where to continue pagination if a previous request was truncated. To get the next set of pages, pass in the NextToken value from the response object of the previous page call. |
| <code>projectName?</code> | <code>string</code> | The name of a project. Using this parameter indicates to return only those jobs that are associated with the specified project. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJobRun(request: Jobs.StartJobRunRequest, options?: RequestOptions): ApiPromise&lt;StartJobRunResponse, Jobs.StartJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs a DataBrew job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startJobRun({ name: "some example string" });
  // TODO: Handle 'response' of type StartJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.startJobRun({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to be run. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startJobRun(request)`

- **OnSuccess**: <code>[StartJobRunResponse](src/models/start-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobs.StartJobRunError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartJobRunResponse, Jobs.StartJobRunError&gt;</code>, with `result.value` of type <code>[StartJobRunResponse](src/models/start-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopJobRun(request: Jobs.StopJobRunRequest, options?: RequestOptions): ApiPromise&lt;StopJobRunResponse, Jobs.StopJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a particular run of a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.stopJobRun({
    name: "some example string",
    runId: "some example string",
  });
  // TODO: Handle 'response' of type StopJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StopJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .stopJobRun({ name: "some example string", runId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to be stopped. |
| <code>runId</code> | <code>string</code> | The ID of the job run to be stopped. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.stopJobRun(request)`

- **OnSuccess**: <code>[StopJobRunResponse](src/models/stop-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobs.StopJobRunError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.stopJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopJobRunResponse, Jobs.StopJobRunError&gt;</code>, with `result.value` of type <code>[StopJobRunResponse](src/models/stop-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProfileJobs

> Source: [ProfileJobs](src/resources/profile-jobs.ts)

<details>
<summary><code>createProfileJob(request?: ProfileJobs.CreateProfileJobRequest, options?: RequestOptions): ApiPromise&lt;CreateProfileJobResponse, ProfileJobs.CreateProfileJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new job to analyze a dataset and create its data profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileJobs.createProfileJob();
  // TODO: Handle 'response' of type CreateProfileJobResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfileJobs.CreateProfileJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileJobs.createProfileJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProfileJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProfileJobsRequest](src/models/profile-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileJobs.createProfileJob(request)`

- **OnSuccess**: <code>[CreateProfileJobResponse](src/models/create-profile-job-response.ts)</code>
- **OnError**: throws <code>[ProfileJobs.CreateProfileJobError](src/resources/profile-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileJobs.createProfileJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProfileJobResponse, ProfileJobs.CreateProfileJobError&gt;</code>, with `result.value` of type <code>[CreateProfileJobResponse](src/models/create-profile-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProfileJob(request: ProfileJobs.UpdateProfileJobRequest, options?: RequestOptions): ApiPromise&lt;UpdateProfileJobResponse, ProfileJobs.UpdateProfileJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of an existing profile job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileJobs.updateProfileJob({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateProfileJobResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfileJobs.UpdateProfileJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileJobs.updateProfileJob({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProfileJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to be updated. |
| <code>body?</code> | <code>[ProfileJobsRequestUpdateProfileJob](src/models/profile-jobs-request-update-profile-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileJobs.updateProfileJob(request)`

- **OnSuccess**: <code>[UpdateProfileJobResponse](src/models/update-profile-job-response.ts)</code>
- **OnError**: throws <code>[ProfileJobs.UpdateProfileJobError](src/resources/profile-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileJobs.updateProfileJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProfileJobResponse, ProfileJobs.UpdateProfileJobError&gt;</code>, with `result.value` of type <code>[UpdateProfileJobResponse](src/models/update-profile-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Projects

> Source: [Projects](src/resources/projects.ts)

<details>
<summary><code>createProject(request?: Projects.CreateProjectRequest, options?: RequestOptions): ApiPromise&lt;CreateProjectResponse, Projects.CreateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DataBrew project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.createProject();
  // TODO: Handle 'response' of type CreateProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.CreateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.createProject().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProjectsRequest](src/models/projects-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.createProject(request)`

- **OnSuccess**: <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: throws <code>[Projects.CreateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.createProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProjectResponse, Projects.CreateProjectError&gt;</code>, with `result.value` of type <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProject(request: Projects.DeleteProjectRequest, options?: RequestOptions): ApiPromise&lt;DeleteProjectResponse, Projects.DeleteProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing DataBrew project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.deleteProject({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.DeleteProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.deleteProject({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the project to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.deleteProject(request)`

- **OnSuccess**: <code>[DeleteProjectResponse](src/models/delete-project-response.ts)</code>
- **OnError**: throws <code>[Projects.DeleteProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.deleteProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteProjectResponse, Projects.DeleteProjectError&gt;</code>, with `result.value` of type <code>[DeleteProjectResponse](src/models/delete-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProject(request: Projects.DescribeProjectRequest, options?: RequestOptions): ApiPromise&lt;DescribeProjectResponse, Projects.DescribeProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the definition of a specific DataBrew project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.describeProject({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.DescribeProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.describeProject({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the project to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.describeProject(request)`

- **OnSuccess**: <code>[DescribeProjectResponse](src/models/describe-project-response.ts)</code>
- **OnError**: throws <code>[Projects.DescribeProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.describeProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeProjectResponse, Projects.DescribeProjectError&gt;</code>, with `result.value` of type <code>[DescribeProjectResponse](src/models/describe-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjects(request?: Projects.ListProjectsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectsResponse, Projects.ListProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the DataBrew projects that are defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.listProjects();
  // TODO: Handle 'response' of type ListProjectsResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.ListProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.listProjects().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.listProjects(request)`

- **OnSuccess**: <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: throws <code>[Projects.ListProjectsError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.listProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectsResponse, Projects.ListProjectsError&gt;</code>, with `result.value` of type <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendProjectSessionAction(request: Projects.SendProjectSessionActionRequest, options?: RequestOptions): ApiPromise&lt;SendProjectSessionActionResponse, Projects.SendProjectSessionActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs a recipe step within an interactive DataBrew session that's currently open.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.sendProjectSessionAction({ name: "some example string" });
  // TODO: Handle 'response' of type SendProjectSessionActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.SendProjectSessionActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.sendProjectSessionAction({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SendProjectSessionActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the project to apply the action to. |
| <code>body?</code> | <code>[ProjectsSendProjectSessionActionRequest](src/models/projects-send-project-session-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.sendProjectSessionAction(request)`

- **OnSuccess**: <code>[SendProjectSessionActionResponse](src/models/send-project-session-action-response.ts)</code>
- **OnError**: throws <code>[Projects.SendProjectSessionActionError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.sendProjectSessionAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SendProjectSessionActionResponse, Projects.SendProjectSessionActionError&gt;</code>, with `result.value` of type <code>[SendProjectSessionActionResponse](src/models/send-project-session-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startProjectSession(request: Projects.StartProjectSessionRequest, options?: RequestOptions): ApiPromise&lt;StartProjectSessionResponse, Projects.StartProjectSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an interactive session, enabling you to manipulate data in a DataBrew project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.startProjectSession({ name: "some example string" });
  // TODO: Handle 'response' of type StartProjectSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.StartProjectSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.startProjectSession({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartProjectSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the project to act upon. |
| <code>body?</code> | <code>[ProjectsStartProjectSessionRequest](src/models/projects-start-project-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.startProjectSession(request)`

- **OnSuccess**: <code>[StartProjectSessionResponse](src/models/start-project-session-response.ts)</code>
- **OnError**: throws <code>[Projects.StartProjectSessionError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.startProjectSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartProjectSessionResponse, Projects.StartProjectSessionError&gt;</code>, with `result.value` of type <code>[StartProjectSessionResponse](src/models/start-project-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProject(request: Projects.UpdateProjectRequest, options?: RequestOptions): ApiPromise&lt;UpdateProjectResponse, Projects.UpdateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of an existing DataBrew project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.updateProject({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.UpdateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.updateProject({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the project to be updated. |
| <code>body?</code> | <code>[ProjectsRequestUpdateProject](src/models/projects-request-update-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.updateProject(request)`

- **OnSuccess**: <code>[UpdateProjectResponse](src/models/update-project-response.ts)</code>
- **OnError**: throws <code>[Projects.UpdateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.updateProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProjectResponse, Projects.UpdateProjectError&gt;</code>, with `result.value` of type <code>[UpdateProjectResponse](src/models/update-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecipeJobs

> Source: [RecipeJobs](src/resources/recipe-jobs.ts)

<details>
<summary><code>createRecipeJob(request?: RecipeJobs.CreateRecipeJobRequest, options?: RequestOptions): ApiPromise&lt;CreateRecipeJobResponse, RecipeJobs.CreateRecipeJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new job to transform input data, using steps defined in an existing Glue DataBrew recipe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipeJobs.createRecipeJob();
  // TODO: Handle 'response' of type CreateRecipeJobResponse
} catch (err) {
  // TODO: Handle 'err' of type RecipeJobs.CreateRecipeJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipeJobs.createRecipeJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRecipeJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RecipeJobsRequest](src/models/recipe-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipeJobs.createRecipeJob(request)`

- **OnSuccess**: <code>[CreateRecipeJobResponse](src/models/create-recipe-job-response.ts)</code>
- **OnError**: throws <code>[RecipeJobs.CreateRecipeJobError](src/resources/recipe-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipeJobs.createRecipeJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRecipeJobResponse, RecipeJobs.CreateRecipeJobError&gt;</code>, with `result.value` of type <code>[CreateRecipeJobResponse](src/models/create-recipe-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRecipeJob(request: RecipeJobs.UpdateRecipeJobRequest, options?: RequestOptions): ApiPromise&lt;UpdateRecipeJobResponse, RecipeJobs.UpdateRecipeJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of an existing DataBrew recipe job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipeJobs.updateRecipeJob({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateRecipeJobResponse
} catch (err) {
  // TODO: Handle 'err' of type RecipeJobs.UpdateRecipeJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipeJobs.updateRecipeJob({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRecipeJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the job to update. |
| <code>body?</code> | <code>[RecipeJobsRequestUpdateRecipeJob](src/models/recipe-jobs-request-update-recipe-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipeJobs.updateRecipeJob(request)`

- **OnSuccess**: <code>[UpdateRecipeJobResponse](src/models/update-recipe-job-response.ts)</code>
- **OnError**: throws <code>[RecipeJobs.UpdateRecipeJobError](src/resources/recipe-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipeJobs.updateRecipeJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRecipeJobResponse, RecipeJobs.UpdateRecipeJobError&gt;</code>, with `result.value` of type <code>[UpdateRecipeJobResponse](src/models/update-recipe-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recipes

> Source: [Recipes](src/resources/recipes.ts)

<details>
<summary><code>batchDeleteRecipeVersion(request: Recipes.BatchDeleteRecipeVersionRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteRecipeVersionResponse, Recipes.BatchDeleteRecipeVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more versions of a recipe at a time. The entire request will be rejected if: The recipe does not exist. There is an invalid version identifier in the list of versions. The version list is empty. The version list size exceeds 50. The version list contains duplicate entries. The request will complete successfully, but with partial failures, if: A version does not exist. A version is being used by a job. You specify LATEST_WORKING, but it's being used by a project. The version fails to be deleted. The LATEST_WORKING version will only be deleted if the recipe has no other versions. If you try to delete LATEST_WORKING while other versions exist (or if they can't be deleted), then LATEST_WORKING will be listed as partial failure in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.batchDeleteRecipeVersion({ name: "some example string" });
  // TODO: Handle 'response' of type BatchDeleteRecipeVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.BatchDeleteRecipeVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.batchDeleteRecipeVersion({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteRecipeVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe whose versions are to be deleted. |
| <code>body?</code> | <code>[RecipesBatchDeleteRecipeVersionRequest](src/models/recipes-batch-delete-recipe-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.batchDeleteRecipeVersion(request)`

- **OnSuccess**: <code>[BatchDeleteRecipeVersionResponse](src/models/batch-delete-recipe-version-response.ts)</code>
- **OnError**: throws <code>[Recipes.BatchDeleteRecipeVersionError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.batchDeleteRecipeVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteRecipeVersionResponse, Recipes.BatchDeleteRecipeVersionError&gt;</code>, with `result.value` of type <code>[BatchDeleteRecipeVersionResponse](src/models/batch-delete-recipe-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRecipe(request?: Recipes.CreateRecipeRequest, options?: RequestOptions): ApiPromise&lt;CreateRecipeResponse, Recipes.CreateRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DataBrew recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.createRecipe();
  // TODO: Handle 'response' of type CreateRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.CreateRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.createRecipe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RecipesRequest](src/models/recipes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.createRecipe(request)`

- **OnSuccess**: <code>[CreateRecipeResponse](src/models/create-recipe-response.ts)</code>
- **OnError**: throws <code>[Recipes.CreateRecipeError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.createRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRecipeResponse, Recipes.CreateRecipeError&gt;</code>, with `result.value` of type <code>[CreateRecipeResponse](src/models/create-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRecipeVersion(request: Recipes.DeleteRecipeVersionRequest, options?: RequestOptions): ApiPromise&lt;DeleteRecipeVersionResponse, Recipes.DeleteRecipeVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single version of a DataBrew recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.deleteRecipeVersion({
    name: "some example string",
    recipeVersion: "some example string",
  });
  // TODO: Handle 'response' of type DeleteRecipeVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.DeleteRecipeVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes
  .deleteRecipeVersion({ name: "some example string", recipeVersion: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRecipeVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe. |
| <code>recipeVersion</code> | <code>string</code> | The version of the recipe to be deleted. You can specify a numeric versions (X.Y) or LATEST_WORKING. LATEST_PUBLISHED is not supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.deleteRecipeVersion(request)`

- **OnSuccess**: <code>[DeleteRecipeVersionResponse](src/models/delete-recipe-version-response.ts)</code>
- **OnError**: throws <code>[Recipes.DeleteRecipeVersionError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.deleteRecipeVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRecipeVersionResponse, Recipes.DeleteRecipeVersionError&gt;</code>, with `result.value` of type <code>[DeleteRecipeVersionResponse](src/models/delete-recipe-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRecipe(request: Recipes.DescribeRecipeRequest, options?: RequestOptions): ApiPromise&lt;DescribeRecipeResponse, Recipes.DescribeRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the definition of a specific DataBrew recipe corresponding to a particular version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.describeRecipe({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.DescribeRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.describeRecipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe to be described. |
| <code>recipeVersion?</code> | <code>string</code> | The recipe version identifier. If this parameter isn't specified, then the latest published version is returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.describeRecipe(request)`

- **OnSuccess**: <code>[DescribeRecipeResponse](src/models/describe-recipe-response.ts)</code>
- **OnError**: throws <code>[Recipes.DescribeRecipeError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.describeRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeRecipeResponse, Recipes.DescribeRecipeError&gt;</code>, with `result.value` of type <code>[DescribeRecipeResponse](src/models/describe-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecipes(request?: Recipes.ListRecipesRequest, options?: RequestOptions): ApiPromise&lt;ListRecipesResponse, Recipes.ListRecipesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the DataBrew recipes that are defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.listRecipes();
  // TODO: Handle 'response' of type ListRecipesResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.ListRecipesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.listRecipes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRecipesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |
| <code>recipeVersion?</code> | <code>string</code> | Return only those recipes with a version identifier of LATEST_WORKING or LATEST_PUBLISHED. If RecipeVersion is omitted, ListRecipes returns all of the LATEST_PUBLISHED recipe versions. Valid values: LATEST_WORKING \| LATEST_PUBLISHED |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.listRecipes(request)`

- **OnSuccess**: <code>[ListRecipesResponse](src/models/list-recipes-response.ts)</code>
- **OnError**: throws <code>[Recipes.ListRecipesError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.listRecipes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRecipesResponse, Recipes.ListRecipesError&gt;</code>, with `result.value` of type <code>[ListRecipesResponse](src/models/list-recipes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publishRecipe(request: Recipes.PublishRecipeRequest, options?: RequestOptions): ApiPromise&lt;PublishRecipeResponse, Recipes.PublishRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes a new version of a DataBrew recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.publishRecipe({ name: "some example string" });
  // TODO: Handle 'response' of type PublishRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.PublishRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.publishRecipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PublishRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe to be published. |
| <code>body?</code> | <code>[RecipesPublishRecipeRequest](src/models/recipes-publish-recipe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.publishRecipe(request)`

- **OnSuccess**: <code>[PublishRecipeResponse](src/models/publish-recipe-response.ts)</code>
- **OnError**: throws <code>[Recipes.PublishRecipeError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.publishRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PublishRecipeResponse, Recipes.PublishRecipeError&gt;</code>, with `result.value` of type <code>[PublishRecipeResponse](src/models/publish-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRecipe(request: Recipes.UpdateRecipeRequest, options?: RequestOptions): ApiPromise&lt;UpdateRecipeResponse, Recipes.UpdateRecipeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of the LATEST_WORKING version of a DataBrew recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipes.updateRecipe({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateRecipeResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipes.UpdateRecipeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipes.updateRecipe({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRecipeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe to be updated. |
| <code>body?</code> | <code>[RecipesRequestUpdateRecipe](src/models/recipes-request-update-recipe.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipes.updateRecipe(request)`

- **OnSuccess**: <code>[UpdateRecipeResponse](src/models/update-recipe-response.ts)</code>
- **OnError**: throws <code>[Recipes.UpdateRecipeError](src/resources/recipes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipes.updateRecipe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRecipeResponse, Recipes.UpdateRecipeError&gt;</code>, with `result.value` of type <code>[UpdateRecipeResponse](src/models/update-recipe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recipeversions

> Source: [Recipeversions](src/resources/recipeversions.ts)

<details>
<summary><code>deleteRecipeVersion2(request: Recipeversions.DeleteRecipeVersion2Request, options?: RequestOptions): ApiPromise&lt;DeleteRecipeVersionResponse, Recipeversions.DeleteRecipeVersion2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single version of a DataBrew recipe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipeversions.deleteRecipeVersion2({
    name: "some example string",
    recipeVersion: "some example string",
  });
  // TODO: Handle 'response' of type DeleteRecipeVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipeversions.DeleteRecipeVersion2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipeversions
  .deleteRecipeVersion2({ name: "some example string", recipeVersion: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRecipeVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe. |
| <code>recipeVersion</code> | <code>string</code> | The version of the recipe to be deleted. You can specify a numeric versions (X.Y) or LATEST_WORKING. LATEST_PUBLISHED is not supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipeversions.deleteRecipeVersion2(request)`

- **OnSuccess**: <code>[DeleteRecipeVersionResponse](src/models/delete-recipe-version-response.ts)</code>
- **OnError**: throws <code>[Recipeversions.DeleteRecipeVersion2Error](src/resources/recipeversions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipeversions.deleteRecipeVersion2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRecipeVersionResponse, Recipeversions.DeleteRecipeVersion2Error&gt;</code>, with `result.value` of type <code>[DeleteRecipeVersionResponse](src/models/delete-recipe-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecipeVersions(request: Recipeversions.ListRecipeVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListRecipeVersionsResponse, Recipeversions.ListRecipeVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a particular DataBrew recipe, except for LATEST_WORKING.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recipeversions.listRecipeVersions({ name: "some example string" });
  // TODO: Handle 'response' of type ListRecipeVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Recipeversions.ListRecipeVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recipeversions.listRecipeVersions({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRecipeVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the recipe for which to return version information. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recipeversions.listRecipeVersions(request)`

- **OnSuccess**: <code>[ListRecipeVersionsResponse](src/models/list-recipe-versions-response.ts)</code>
- **OnError**: throws <code>[Recipeversions.ListRecipeVersionsError](src/resources/recipeversions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recipeversions.listRecipeVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRecipeVersionsResponse, Recipeversions.ListRecipeVersionsError&gt;</code>, with `result.value` of type <code>[ListRecipeVersionsResponse](src/models/list-recipe-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rulesets

> Source: [Rulesets](src/resources/rulesets.ts)

<details>
<summary><code>createRuleset(request?: Rulesets.CreateRulesetRequest, options?: RequestOptions): ApiPromise&lt;CreateRulesetResponse, Rulesets.CreateRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rulesets.createRuleset();
  // TODO: Handle 'response' of type CreateRulesetResponse
} catch (err) {
  // TODO: Handle 'err' of type Rulesets.CreateRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rulesets.createRuleset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRulesetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RulesetsRequest](src/models/rulesets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rulesets.createRuleset(request)`

- **OnSuccess**: <code>[CreateRulesetResponse](src/models/create-ruleset-response.ts)</code>
- **OnError**: throws <code>[Rulesets.CreateRulesetError](src/resources/rulesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rulesets.createRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRulesetResponse, Rulesets.CreateRulesetError&gt;</code>, with `result.value` of type <code>[CreateRulesetResponse](src/models/create-ruleset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRuleset(request: Rulesets.DeleteRulesetRequest, options?: RequestOptions): ApiPromise&lt;DeleteRulesetResponse, Rulesets.DeleteRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rulesets.deleteRuleset({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteRulesetResponse
} catch (err) {
  // TODO: Handle 'err' of type Rulesets.DeleteRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rulesets.deleteRuleset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteRulesetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the ruleset to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rulesets.deleteRuleset(request)`

- **OnSuccess**: <code>[DeleteRulesetResponse](src/models/delete-ruleset-response.ts)</code>
- **OnError**: throws <code>[Rulesets.DeleteRulesetError](src/resources/rulesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rulesets.deleteRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteRulesetResponse, Rulesets.DeleteRulesetError&gt;</code>, with `result.value` of type <code>[DeleteRulesetResponse](src/models/delete-ruleset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuleset(request: Rulesets.DescribeRulesetRequest, options?: RequestOptions): ApiPromise&lt;DescribeRulesetResponse, Rulesets.DescribeRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about the ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rulesets.describeRuleset({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeRulesetResponse
} catch (err) {
  // TODO: Handle 'err' of type Rulesets.DescribeRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rulesets.describeRuleset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeRulesetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the ruleset to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rulesets.describeRuleset(request)`

- **OnSuccess**: <code>[DescribeRulesetResponse](src/models/describe-ruleset-response.ts)</code>
- **OnError**: throws <code>[Rulesets.DescribeRulesetError](src/resources/rulesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rulesets.describeRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeRulesetResponse, Rulesets.DescribeRulesetError&gt;</code>, with `result.value` of type <code>[DescribeRulesetResponse](src/models/describe-ruleset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRulesets(request?: Rulesets.ListRulesetsRequest, options?: RequestOptions): ApiPromise&lt;ListRulesetsResponse, Rulesets.ListRulesetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all rulesets available in the current account or rulesets associated with a specific resource (dataset).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rulesets.listRulesets();
  // TODO: Handle 'response' of type ListRulesetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Rulesets.ListRulesetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rulesets.listRulesets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRulesetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetArn?</code> | <code>string</code> | The Amazon Resource Name (ARN) of a resource (dataset). Using this parameter indicates to return only those rulesets that are associated with the specified resource. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | A token generated by DataBrew that specifies where to continue pagination if a previous request was truncated. To get the next set of pages, pass in the NextToken value from the response object of the previous page call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rulesets.listRulesets(request)`

- **OnSuccess**: <code>[ListRulesetsResponse](src/models/list-rulesets-response.ts)</code>
- **OnError**: throws <code>[Rulesets.ListRulesetsError](src/resources/rulesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rulesets.listRulesets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRulesetsResponse, Rulesets.ListRulesetsError&gt;</code>, with `result.value` of type <code>[ListRulesetsResponse](src/models/list-rulesets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRuleset(request: Rulesets.UpdateRulesetRequest, options?: RequestOptions): ApiPromise&lt;UpdateRulesetResponse, Rulesets.UpdateRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates specified ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rulesets.updateRuleset({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateRulesetResponse
} catch (err) {
  // TODO: Handle 'err' of type Rulesets.UpdateRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rulesets.updateRuleset({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRulesetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the ruleset to be updated. |
| <code>body?</code> | <code>[RulesetsRequestUpdateRuleset](src/models/rulesets-request-update-ruleset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rulesets.updateRuleset(request)`

- **OnSuccess**: <code>[UpdateRulesetResponse](src/models/update-ruleset-response.ts)</code>
- **OnError**: throws <code>[Rulesets.UpdateRulesetError](src/resources/rulesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rulesets.updateRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRulesetResponse, Rulesets.UpdateRulesetError&gt;</code>, with `result.value` of type <code>[UpdateRulesetResponse](src/models/update-ruleset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Schedules

> Source: [Schedules](src/resources/schedules.ts)

<details>
<summary><code>createSchedule(request?: Schedules.CreateScheduleRequest, options?: RequestOptions): ApiPromise&lt;CreateScheduleResponse, Schedules.CreateScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.createSchedule();
  // TODO: Handle 'response' of type CreateScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedules.CreateScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.createSchedule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SchedulesRequest](src/models/schedules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.createSchedule(request)`

- **OnSuccess**: <code>[CreateScheduleResponse](src/models/create-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedules.CreateScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.createSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateScheduleResponse, Schedules.CreateScheduleError&gt;</code>, with `result.value` of type <code>[CreateScheduleResponse](src/models/create-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchedule(request: Schedules.DeleteScheduleRequest, options?: RequestOptions): ApiPromise&lt;DeleteScheduleResponse, Schedules.DeleteScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified DataBrew schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.deleteSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type DeleteScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedules.DeleteScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.deleteSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.deleteSchedule(request)`

- **OnSuccess**: <code>[DeleteScheduleResponse](src/models/delete-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedules.DeleteScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.deleteSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteScheduleResponse, Schedules.DeleteScheduleError&gt;</code>, with `result.value` of type <code>[DeleteScheduleResponse](src/models/delete-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSchedule(request: Schedules.DescribeScheduleRequest, options?: RequestOptions): ApiPromise&lt;DescribeScheduleResponse, Schedules.DescribeScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the definition of a specific DataBrew schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.describeSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type DescribeScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedules.DescribeScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.describeSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule to be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.describeSchedule(request)`

- **OnSuccess**: <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedules.DescribeScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.describeSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeScheduleResponse, Schedules.DescribeScheduleError&gt;</code>, with `result.value` of type <code>[DescribeScheduleResponse](src/models/describe-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSchedules(request?: Schedules.ListSchedulesRequest, options?: RequestOptions): ApiPromise&lt;ListSchedulesResponse, Schedules.ListSchedulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the DataBrew schedules that are defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.listSchedules();
  // TODO: Handle 'response' of type ListSchedulesResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedules.ListSchedulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.listSchedules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSchedulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobName?</code> | <code>string</code> | The name of the job that these schedules apply to. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in this request. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.listSchedules(request)`

- **OnSuccess**: <code>[ListSchedulesResponse](src/models/list-schedules-response.ts)</code>
- **OnError**: throws <code>[Schedules.ListSchedulesError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.listSchedules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSchedulesResponse, Schedules.ListSchedulesError&gt;</code>, with `result.value` of type <code>[ListSchedulesResponse](src/models/list-schedules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSchedule(request: Schedules.UpdateScheduleRequest, options?: RequestOptions): ApiPromise&lt;UpdateScheduleResponse, Schedules.UpdateScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the definition of an existing DataBrew schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.updateSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Schedules.UpdateScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.updateSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule to update. |
| <code>body?</code> | <code>[SchedulesRequestUpdateSchedule](src/models/schedules-request-update-schedule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.updateSchedule(request)`

- **OnSuccess**: <code>[UpdateScheduleResponse](src/models/update-schedule-response.ts)</code>
- **OnError**: throws <code>[Schedules.UpdateScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.updateSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateScheduleResponse, Schedules.UpdateScheduleError&gt;</code>, with `result.value` of type <code>[UpdateScheduleResponse](src/models/update-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the tags for a DataBrew resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) string that uniquely identifies the DataBrew resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The DataBrew resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN). For DataBrew, you can tag a dataset, a job, a project, or a recipe. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes metadata tags from a DataBrew resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | A DataBrew resource from which you want to remove a tag or tags. The value for this parameter is an Amazon Resource Name (ARN). |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys (names) of one or more tags to be removed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGlueDatabrewError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

