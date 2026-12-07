import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterExpression = {
  /**
   * The expression which includes condition names followed by substitution variables, possibly
   * grouped and combined with other conditions. For example, "(starts_with :prefix1 or starts_with
   * :prefix2) and (ends_with :suffix1 or ends_with :suffix2)". Substitution variables should start
   * with ':' symbol.
   */
  expression: string;
  /** The map of substitution variable names to their values used in this filter expression. */
  valuesMap: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterExpressionSchema: Schema<FilterExpression> = s.object<FilterExpression>(
  {
    expression: s.string(),
    valuesMap: s.record(s.string(), s.string()),
    _keysMap: {
      expression: "Expression",
      valuesMap: "ValuesMap",
    },
  },
  { additionalProperties: s.json() },
);
