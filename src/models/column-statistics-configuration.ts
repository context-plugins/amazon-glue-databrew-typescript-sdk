import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSelectorSchema, type ColumnSelector } from "./column-selector.js";
import { statisticsConfigurationSchema, type StatisticsConfiguration } from "./statistics-configuration.js";

export type ColumnStatisticsConfiguration = {
  /**
   * List of column selectors. Selectors can be used to select columns from the dataset. When
   * selectors are undefined, configuration will be applied to all supported columns.
   */
  selectors?: ColumnSelector[];
  statistics: StatisticsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnStatisticsConfigurationSchema: Schema<ColumnStatisticsConfiguration> =
  s.object<ColumnStatisticsConfiguration>(
    {
      selectors: s.optional(s.array(s.lazy(() => columnSelectorSchema))),
      statistics: statisticsConfigurationSchema,
      _keysMap: {
        selectors: "Selectors",
        statistics: "Statistics",
      },
    },
    { additionalProperties: s.json() },
  );
