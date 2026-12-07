import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColumnSelector = {
  /** A regular expression for selecting a column from a dataset. */
  regex?: string;
  /** The name of a column from a dataset. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnSelectorSchema: Schema<ColumnSelector> = s.object<ColumnSelector>(
  {
    regex: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      regex: "Regex",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
