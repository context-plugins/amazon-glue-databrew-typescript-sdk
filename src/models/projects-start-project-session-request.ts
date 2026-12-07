import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectsStartProjectSessionRequest = {
  /**
   * A value that, if true, enables you to take control of a session, even if a different client is
   * currently accessing the project.
   */
  assumeControl?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsStartProjectSessionRequestSchema: Schema<ProjectsStartProjectSessionRequest> =
  s.object<ProjectsStartProjectSessionRequest>(
    {
      assumeControl: s.optional(s.boolean()),
      _keysMap: {
        assumeControl: "AssumeControl",
      },
    },
    { additionalProperties: s.json() },
  );
