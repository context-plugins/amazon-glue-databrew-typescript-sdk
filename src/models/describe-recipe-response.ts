import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeStepSchema, type RecipeStep } from "./recipe-step.js";

export type DescribeRecipeResponse = {
  /** The identifier (user name) of the user who created the recipe. */
  createdBy?: string;
  /** The date and time that the recipe was created. */
  createDate?: Date;
  /** The identifier (user name) of the user who last modified the recipe. */
  lastModifiedBy?: string;
  /** The date and time that the recipe was last modified. */
  lastModifiedDate?: Date;
  /** The name of the project associated with this recipe. */
  projectName?: string;
  /** The identifier (user name) of the user who last published the recipe. */
  publishedBy?: string;
  /** The date and time when the recipe was last published. */
  publishedDate?: Date;
  /** The description of the recipe. */
  description?: string;
  /** The name of the recipe. */
  name: string;
  /**
   * One or more steps to be performed by the recipe. Each step consists of an action, and the
   * conditions under which the action should succeed.
   */
  steps?: RecipeStep[];
  /** Metadata tags associated with this project. */
  tags?: Record<string, string>;
  /** The ARN of the recipe. */
  resourceArn?: string;
  /** The recipe version identifier. */
  recipeVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecipeResponseSchema: Schema<DescribeRecipeResponse> = s.object<DescribeRecipeResponse>(
  {
    createdBy: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    lastModifiedBy: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    projectName: s.optional(s.string()),
    publishedBy: s.optional(s.string()),
    publishedDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    name: s.string(),
    steps: s.optional(s.array(s.lazy(() => recipeStepSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    resourceArn: s.optional(s.string()),
    recipeVersion: s.optional(s.string()),
    _keysMap: {
      createdBy: "CreatedBy",
      createDate: "CreateDate",
      lastModifiedBy: "LastModifiedBy",
      lastModifiedDate: "LastModifiedDate",
      projectName: "ProjectName",
      publishedBy: "PublishedBy",
      publishedDate: "PublishedDate",
      description: "Description",
      name: "Name",
      steps: "Steps",
      tags: "Tags",
      resourceArn: "ResourceArn",
      recipeVersion: "RecipeVersion",
    },
  },
  { additionalProperties: s.json() },
);
