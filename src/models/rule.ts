import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSelectorSchema, type ColumnSelector } from "./column-selector.js";
import { thresholdSchema, type Threshold } from "./threshold.js";

export type Rule = {
  /** The name of the rule. */
  name: string;
  /**
   * A value that specifies whether the rule is disabled. Once a rule is disabled, a profile job
   * will not validate it during a job run. Default value is false.
   */
  disabled?: boolean;
  /**
   * The expression which includes column references, condition names followed by variable
   * references, possibly grouped and combined with other conditions. For example, (:col1
   * starts_with :prefix1 or :col1 starts_with :prefix2) and (:col1 ends_with :suffix1 or :col1
   * ends_with :suffix2). Column and value references are substitution variables that should start
   * with the ':' symbol. Depending on the context, substitution variables' values can be either an
   * actual value or a column name. These values are defined in the SubstitutionMap. If a
   * CheckExpression starts with a column reference, then ColumnSelec
   */
  checkExpression: string;
  /**
   * The map of substitution variable names to their values used in a check expression. Variable
   * names should start with a ':' (colon). Variable values can either be actual values or column
   * names. To differentiate between the two, column names should be enclosed in backticks, for
   * example, ":col1": "`Column A`".
   */
  substitutionMap?: Record<string, string>;
  threshold?: Threshold;
  /**
   * List of column selectors. Selectors can be used to select columns using a name or regular
   * expression from the dataset. Rule will be applied to selected columns.
   */
  columnSelectors?: ColumnSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    name: s.string(),
    disabled: s.optional(s.boolean()),
    checkExpression: s.string(),
    substitutionMap: s.optional(s.record(s.string(), s.string())),
    threshold: s.optional(s.lazy(() => thresholdSchema)),
    columnSelectors: s.optional(s.array(s.lazy(() => columnSelectorSchema))),
    _keysMap: {
      name: "Name",
      disabled: "Disabled",
      checkExpression: "CheckExpression",
      substitutionMap: "SubstitutionMap",
      threshold: "Threshold",
      columnSelectors: "ColumnSelectors",
    },
  },
  { additionalProperties: s.json() },
);
