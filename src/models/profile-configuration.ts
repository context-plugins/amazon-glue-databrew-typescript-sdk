import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSelectorSchema, type ColumnSelector } from "./column-selector.js";
import {
  columnStatisticsConfigurationSchema,
  type ColumnStatisticsConfiguration,
} from "./column-statistics-configuration.js";
import {
  entityDetectorConfigurationSchema,
  type EntityDetectorConfiguration,
} from "./entity-detector-configuration.js";
import { statisticsConfigurationSchema, type StatisticsConfiguration } from "./statistics-configuration.js";

export type ProfileConfiguration = {
  datasetStatisticsConfiguration?: StatisticsConfiguration;
  /**
   * List of column selectors. ProfileColumns can be used to select columns from the dataset. When
   * ProfileColumns is undefined, the profile job will profile all supported columns.
   */
  profileColumns?: ColumnSelector[];
  /**
   * List of configurations for column evaluations. ColumnStatisticsConfigurations are used to
   * select evaluations and override parameters of evaluations for particular columns. When
   * ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns
   * and run all supported evaluations.
   */
  columnStatisticsConfigurations?: ColumnStatisticsConfiguration[];
  entityDetectorConfiguration?: EntityDetectorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileConfigurationSchema: Schema<ProfileConfiguration> = s.object<ProfileConfiguration>(
  {
    datasetStatisticsConfiguration: s.optional(s.lazy(() => statisticsConfigurationSchema)),
    profileColumns: s.optional(s.array(s.lazy(() => columnSelectorSchema))),
    columnStatisticsConfigurations: s.optional(s.array(s.lazy(() => columnStatisticsConfigurationSchema))),
    entityDetectorConfiguration: s.optional(s.lazy(() => entityDetectorConfigurationSchema)),
    _keysMap: {
      datasetStatisticsConfiguration: "DatasetStatisticsConfiguration",
      profileColumns: "ProfileColumns",
      columnStatisticsConfigurations: "ColumnStatisticsConfigurations",
      entityDetectorConfiguration: "EntityDetectorConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
