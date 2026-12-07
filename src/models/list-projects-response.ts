import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSchema, type Project } from "./project.js";

export type ListProjectsResponse = {
  /** A list of projects that are defined . */
  projects: Project[];
  /** A token that you can use in a subsequent call to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectsResponseSchema: Schema<ListProjectsResponse> = s.object<ListProjectsResponse>(
  {
    projects: s.array(s.lazy(() => projectSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      projects: "Projects",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
