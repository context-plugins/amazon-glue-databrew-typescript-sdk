import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipeStepSchema, type RecipeStep } from "./recipe-step.js";
import { viewFrameSchema, type ViewFrame } from "./view-frame.js";

export type ProjectsSendProjectSessionActionRequest = {
  /** If true, the result of the recipe step will be returned, but not applied. */
  preview?: boolean;
  recipeStep?: RecipeStep;
  /**
   * The index from which to preview a step. This index is used to preview the result of steps that
   * have already been applied, so that the resulting view frame is from earlier in the view frame
   * stack.
   */
  stepIndex?: number;
  /**
   * A unique identifier for an interactive session that's currently open and ready for work. The
   * action will be performed on this session.
   */
  clientSessionId?: string;
  viewFrame?: ViewFrame;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsSendProjectSessionActionRequestSchema: Schema<ProjectsSendProjectSessionActionRequest> =
  s.object<ProjectsSendProjectSessionActionRequest>(
    {
      preview: s.optional(s.boolean()),
      recipeStep: s.optional(s.lazy(() => recipeStepSchema)),
      stepIndex: s.optional(s.int()),
      clientSessionId: s.optional(s.string()),
      viewFrame: s.optional(s.lazy(() => viewFrameSchema)),
      _keysMap: {
        preview: "Preview",
        recipeStep: "RecipeStep",
        stepIndex: "StepIndex",
        clientSessionId: "ClientSessionId",
        viewFrame: "ViewFrame",
      },
    },
    { additionalProperties: s.json() },
  );
