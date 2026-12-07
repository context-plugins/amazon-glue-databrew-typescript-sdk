import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datetimeOptionsSchema, type DatetimeOptions } from "./datetime-options.js";
import { filterExpressionSchema, type FilterExpression } from "./filter-expression.js";
import { typeSchema, type Type } from "./type.js";

export type DatasetParameter = {
  /** The name of the parameter that is used in the dataset's Amazon S3 path. */
  name: string;
  /** The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'. */
  type: Type;
  datetimeOptions?: DatetimeOptions;
  /**
   * Optional boolean value that defines whether the captured value of this parameter should be used
   * to create a new column in a dataset.
   */
  createColumn?: boolean;
  filter?: FilterExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetParameterSchema: Schema<DatasetParameter> = s.object<DatasetParameter>(
  {
    name: s.string(),
    type: typeSchema,
    datetimeOptions: s.optional(s.lazy(() => datetimeOptionsSchema)),
    createColumn: s.optional(s.boolean()),
    filter: s.optional(s.lazy(() => filterExpressionSchema)),
    _keysMap: {
      name: "Name",
      type: "Type",
      datetimeOptions: "DatetimeOptions",
      createColumn: "CreateColumn",
      filter: "Filter",
    },
  },
  { additionalProperties: s.json() },
);
