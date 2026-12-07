import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleSchema, type Sample } from "./sample.js";

export type ProjectsRequest = {
  /** The name of an existing dataset to associate this project with. */
  datasetName: string;
  /**
   * A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen
   * (-), period (.), and space.
   */
  name: string;
  /** The name of an existing recipe to associate with the project. */
  recipeName: string;
  sample?: Sample;
  /**
   * The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed
   * for this request.
   */
  roleArn: string;
  /** Metadata tags to apply to this project. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsRequestSchema: Schema<ProjectsRequest> = s.object<ProjectsRequest>(
  {
    datasetName: s.string(),
    name: s.string(),
    recipeName: s.string(),
    sample: s.optional(s.lazy(() => sampleSchema)),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      datasetName: "DatasetName",
      name: "Name",
      recipeName: "RecipeName",
      sample: "Sample",
      roleArn: "RoleArn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
