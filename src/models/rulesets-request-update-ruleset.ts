import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type RulesetsRequestUpdateRuleset = {
  /** The description of the ruleset. */
  description?: string;
  /**
   * A list of rules that are defined with the ruleset. A rule includes one or more checks to be
   * validated on a DataBrew dataset.
   */
  rules: Rule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesetsRequestUpdateRulesetSchema: Schema<RulesetsRequestUpdateRuleset> =
  s.object<RulesetsRequestUpdateRuleset>(
    {
      description: s.optional(s.string()),
      rules: s.array(s.lazy(() => ruleSchema)),
      _keysMap: {
        description: "Description",
        rules: "Rules",
      },
    },
    { additionalProperties: s.json() },
  );
