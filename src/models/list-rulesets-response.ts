import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulesetItemSchema, type RulesetItem } from "./ruleset-item.js";

export type ListRulesetsResponse = {
  /** A list of RulesetItem. RulesetItem contains meta data of a ruleset. */
  rulesets: RulesetItem[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRulesetsResponseSchema: Schema<ListRulesetsResponse> = s.object<ListRulesetsResponse>(
  {
    rulesets: s.array(s.lazy(() => rulesetItemSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      rulesets: "Rulesets",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
