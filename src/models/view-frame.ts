import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsSchema, type Analytics } from "./analytics.js";

export type ViewFrame = {
  /** The starting index for the range of columns to return in the view frame. */
  startColumnIndex: number;
  /**
   * The number of columns to include in the view frame, beginning with the StartColumnIndex value
   * and ignoring any columns in the HiddenColumns list.
   */
  columnRange?: number;
  /** A list of columns to hide in the view frame. */
  hiddenColumns?: string[];
  /** The starting index for the range of rows to return in the view frame. */
  startRowIndex?: number;
  /** The number of rows to include in the view frame, beginning with the StartRowIndex value. */
  rowRange?: number;
  /** Controls if analytics computation is enabled or disabled. Enabled by default. */
  analytics?: Analytics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewFrameSchema: Schema<ViewFrame> = s.object<ViewFrame>(
  {
    startColumnIndex: s.int(),
    columnRange: s.optional(s.int()),
    hiddenColumns: s.optional(s.array(s.string())),
    startRowIndex: s.optional(s.int()),
    rowRange: s.optional(s.int()),
    analytics: s.optional(s.lazy(() => analyticsSchema)),
    _keysMap: {
      startColumnIndex: "StartColumnIndex",
      columnRange: "ColumnRange",
      hiddenColumns: "HiddenColumns",
      startRowIndex: "StartRowIndex",
      rowRange: "RowRange",
      analytics: "Analytics",
    },
  },
  { additionalProperties: s.json() },
);
