import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleSchema, type Sample } from "./sample.js";

export type ProjectsRequestUpdateProject = {
  sample?: Sample;
  /** The Amazon Resource Name (ARN) of the IAM role to be assumed for this request. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsRequestUpdateProjectSchema: Schema<ProjectsRequestUpdateProject> =
  s.object<ProjectsRequestUpdateProject>(
    {
      sample: s.optional(s.lazy(() => sampleSchema)),
      roleArn: s.string(),
      _keysMap: {
        sample: "Sample",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
