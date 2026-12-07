import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RulesetItem = {
  /** The ID of the Amazon Web Services account that owns the ruleset. */
  accountId?: string;
  /** The Amazon Resource Name (ARN) of the user who created the ruleset. */
  createdBy?: string;
  /** The date and time that the ruleset was created. */
  createDate?: Date;
  /** The description of the ruleset. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the user who last modified the ruleset. */
  lastModifiedBy?: string;
  /** The modification date and time of the ruleset. */
  lastModifiedDate?: Date;
  /** The name of the ruleset. */
  name: string;
  /** The Amazon Resource Name (ARN) for the ruleset. */
  resourceArn?: string;
  /** The number of rules that are defined in the ruleset. */
  ruleCount?: number;
  /** Metadata tags that have been applied to the ruleset. */
  tags?: Record<string, string>;
  /** The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with. */
  targetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesetItemSchema: Schema<RulesetItem> = s.object<RulesetItem>(
  {
    accountId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    lastModifiedBy: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    name: s.string(),
    resourceArn: s.optional(s.string()),
    ruleCount: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    targetArn: s.string(),
    _keysMap: {
      accountId: "AccountId",
      createdBy: "CreatedBy",
      createDate: "CreateDate",
      description: "Description",
      lastModifiedBy: "LastModifiedBy",
      lastModifiedDate: "LastModifiedDate",
      name: "Name",
      resourceArn: "ResourceArn",
      ruleCount: "RuleCount",
      tags: "Tags",
      targetArn: "TargetArn",
    },
  },
  { additionalProperties: s.json() },
);
