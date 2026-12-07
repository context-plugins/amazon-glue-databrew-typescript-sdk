import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatisticOverride = {
  /** The name of an evaluation */
  statistic: string;
  /** A map that includes overrides of an evaluation’s parameters. */
  parameters: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticOverrideSchema: Schema<StatisticOverride> = s.object<StatisticOverride>(
  {
    statistic: s.string(),
    parameters: s.record(s.string(), s.string()),
    _keysMap: {
      statistic: "Statistic",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
