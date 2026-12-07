import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";
import { orderedBySchema, type OrderedBy } from "./ordered-by.js";

export type FilesLimit = {
  /** The number of Amazon S3 files to select. */
  maxFiles: number;
  /**
   * A criteria to use for Amazon S3 files sorting before their selection. By default uses
   * LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.
   */
  orderedBy?: OrderedBy;
  /**
   * A criteria to use for Amazon S3 files sorting before their selection. By default uses
   * DESCENDING order, i.e. most recent files are selected first. Another possible value is
   * ASCENDING.
   */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesLimitSchema: Schema<FilesLimit> = s.object<FilesLimit>(
  {
    maxFiles: s.int(),
    orderedBy: s.optional(s.lazy(() => orderedBySchema)),
    order: s.optional(s.lazy(() => orderSchema)),
    _keysMap: {
      maxFiles: "MaxFiles",
      orderedBy: "OrderedBy",
      order: "Order",
    },
  },
  { additionalProperties: s.json() },
);
