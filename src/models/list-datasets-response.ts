import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetSchema, type Dataset } from "./dataset.js";

export type ListDatasetsResponse = {
  /** A list of datasets that are defined. */
  datasets: Dataset[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetsResponseSchema: Schema<ListDatasetsResponse> = s.object<ListDatasetsResponse>(
  {
    datasets: s.array(s.lazy(() => datasetSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      datasets: "Datasets",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
