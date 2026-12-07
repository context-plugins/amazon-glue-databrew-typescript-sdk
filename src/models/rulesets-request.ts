import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type RulesetsRequest = {
  /**
   * The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9),
   * hyphen (-), period (.), and space.
   */
  name: string;
  /** The description of the ruleset. */
  description?: string;
  /** The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with. */
  targetArn: string;
  /**
   * A list of rules that are defined with the ruleset. A rule includes one or more checks to be
   * validated on a DataBrew dataset.
   */
  rules: Rule[];
  /** Metadata tags to apply to the ruleset. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesetsRequestSchema: Schema<RulesetsRequest> = s.object<RulesetsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    targetArn: s.string(),
    rules: s.array(s.lazy(() => ruleSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      targetArn: "TargetArn",
      rules: "Rules",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
