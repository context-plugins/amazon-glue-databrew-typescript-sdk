import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetParameterSchema, type DatasetParameter } from "./dataset-parameter.js";
import { filesLimitSchema, type FilesLimit } from "./files-limit.js";
import { filterExpressionSchema, type FilterExpression } from "./filter-expression.js";

export type PathOptions = {
  lastModifiedDateCondition?: FilterExpression;
  filesLimit?: FilesLimit;
  /**
   * A structure that maps names of parameters used in the Amazon S3 path of a dataset to their
   * definitions.
   */
  parameters?: Record<string, DatasetParameter>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathOptionsSchema: Schema<PathOptions> = s.object<PathOptions>(
  {
    lastModifiedDateCondition: s.optional(s.lazy(() => filterExpressionSchema)),
    filesLimit: s.optional(s.lazy(() => filesLimitSchema)),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => datasetParameterSchema),
      ),
    ),
    _keysMap: {
      lastModifiedDateCondition: "LastModifiedDateCondition",
      filesLimit: "FilesLimit",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
