import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A criteria to use for Amazon S3 files sorting before their selection. By default uses
 * LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.
 */
export const OrderedBy = {
  LastModifiedDate: "LAST_MODIFIED_DATE",
} as const;
export type OrderedBy = (typeof OrderedBy)[keyof typeof OrderedBy] | (string & {});

export const orderedBySchema: EnumSchema<OrderedBy> = s.enumOf<OrderedBy>(OrderedBy);
