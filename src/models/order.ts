import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A criteria to use for Amazon S3 files sorting before their selection. By default uses DESCENDING
 * order, i.e. most recent files are selected first. Another possible value is ASCENDING.
 */
export const Order = {
  Descending: "DESCENDING",
  Ascending: "ASCENDING",
} as const;
export type Order = (typeof Order)[keyof typeof Order] | (string & {});

export const orderSchema: EnumSchema<Order> = s.enumOf<Order>(Order);
