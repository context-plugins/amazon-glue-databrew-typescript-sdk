import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'. */
export const Type = {
  Datetime: "Datetime",
  Number: "Number",
  String: "String",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
