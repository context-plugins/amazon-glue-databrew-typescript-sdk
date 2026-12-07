import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statisticOverrideSchema, type StatisticOverride } from "./statistic-override.js";

export type StatisticsConfiguration = {
  /**
   * List of included evaluations. When the list is undefined, all supported evaluations will be
   * included.
   */
  includedStatistics?: string[];
  /** List of overrides for evaluations. */
  overrides?: StatisticOverride[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticsConfigurationSchema: Schema<StatisticsConfiguration> =
  s.object<StatisticsConfiguration>(
    {
      includedStatistics: s.optional(s.array(s.string())),
      overrides: s.optional(s.array(s.lazy(() => statisticOverrideSchema))),
      _keysMap: {
        includedStatistics: "IncludedStatistics",
        overrides: "Overrides",
      },
    },
    { additionalProperties: s.json() },
  );
