import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllowedStatistics = {
  /** One or more column statistics to allow for columns that contain detected entities. */
  statistics: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allowedStatisticsSchema: Schema<AllowedStatistics> = s.object<AllowedStatistics>(
  {
    statistics: s.array(s.string()),
    _keysMap: {
      statistics: "Statistics",
    },
  },
  { additionalProperties: s.json() },
);
