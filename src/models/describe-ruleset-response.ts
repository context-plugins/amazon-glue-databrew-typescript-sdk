import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type DescribeRulesetResponse = {
  /** The name of the ruleset. */
  name: string;
  /** The description of the ruleset. */
  description?: string;
  /** The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with. */
  targetArn?: string;
  /**
   * A list of rules that are defined with the ruleset. A rule includes one or more checks to be
   * validated on a DataBrew dataset.
   */
  rules?: Rule[];
  /** The date and time that the ruleset was created. */
  createDate?: Date;
  /** The Amazon Resource Name (ARN) of the user who created the ruleset. */
  createdBy?: string;
  /** The Amazon Resource Name (ARN) of the user who last modified the ruleset. */
  lastModifiedBy?: string;
  /** The modification date and time of the ruleset. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) for the ruleset. */
  resourceArn?: string;
  /** Metadata tags that have been applied to the ruleset. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRulesetResponseSchema: Schema<DescribeRulesetResponse> =
  s.object<DescribeRulesetResponse>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      targetArn: s.optional(s.string()),
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      createDate: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      lastModifiedBy: s.optional(s.string()),
      lastModifiedDate: s.optional(s.dateTime()),
      resourceArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        targetArn: "TargetArn",
        rules: "Rules",
        createDate: "CreateDate",
        createdBy: "CreatedBy",
        lastModifiedBy: "LastModifiedBy",
        lastModifiedDate: "LastModifiedDate",
        resourceArn: "ResourceArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
