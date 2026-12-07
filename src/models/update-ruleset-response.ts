import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRulesetResponse = {
  /** The name of the updated ruleset. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRulesetResponseSchema: Schema<UpdateRulesetResponse> = s.object<UpdateRulesetResponse>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
