import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job type of the job, which must be one of the following: PROFILE - A job to analyze a
 * dataset, to determine its size, data types, data distribution, and more. RECIPE - A job to apply
 * one or more transformations to a dataset.
 */
export const TypeJob = {
  Profile: "PROFILE",
  Recipe: "RECIPE",
} as const;
export type TypeJob = (typeof TypeJob)[keyof typeof TypeJob] | (string & {});

export const typeJobSchema: EnumSchema<TypeJob> = s.enumOf<TypeJob>(TypeJob);
