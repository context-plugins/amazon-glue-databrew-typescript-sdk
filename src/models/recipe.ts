import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeStepSchema, type RecipeStep } from "./recipe-step.js";

export type Recipe = {
  /** The Amazon Resource Name (ARN) of the user who created the recipe. */
  createdBy?: string;
  /** The date and time that the recipe was created. */
  createDate?: Date;
  /** The Amazon Resource Name (ARN) of the user who last modified the recipe. */
  lastModifiedBy?: string;
  /** The last modification date and time of the recipe. */
  lastModifiedDate?: Date;
  /** The name of the project that the recipe is associated with. */
  projectName?: string;
  /** The Amazon Resource Name (ARN) of the user who published the recipe. */
  publishedBy?: string;
  /** The date and time when the recipe was published. */
  publishedDate?: Date;
  /** The description of the recipe. */
  description?: string;
  /** The unique name for the recipe. */
  name: string;
  /** The Amazon Resource Name (ARN) for the recipe. */
  resourceArn?: string;
  /** A list of steps that are defined by the recipe. */
  steps?: RecipeStep[];
  /** Metadata tags that have been applied to the recipe. */
  tags?: Record<string, string>;
  /**
   * The identifier for the version for the recipe. Must be one of the following: Numeric version
   * (X.Y) - X and Y stand for major and minor version numbers. The maximum length of each is 6
   * digits, and neither can be negative values. Both X and Y are required, and "0.0" isn't a valid
   * version. LATEST_WORKING - the most recent valid version being developed in a DataBrew project.
   * LATEST_PUBLISHED - the most recent published version.
   */
  recipeVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipeSchema: Schema<Recipe> = s.object<Recipe>(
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
    resourceArn: s.optional(s.string()),
    steps: s.optional(s.array(s.lazy(() => recipeStepSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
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
      resourceArn: "ResourceArn",
      steps: "Steps",
      tags: "Tags",
      recipeVersion: "RecipeVersion",
    },
  },
  { additionalProperties: s.json() },
);
