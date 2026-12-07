import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendProjectSessionActionResponse = {
  /** A message indicating the result of performing the action. */
  result?: string;
  /** The name of the project that was affected by the action. */
  name: string;
  /** A unique identifier for the action that was performed. */
  actionId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendProjectSessionActionResponseSchema: Schema<SendProjectSessionActionResponse> =
  s.object<SendProjectSessionActionResponse>(
    {
      result: s.optional(s.string()),
      name: s.string(),
      actionId: s.optional(s.int()),
      _keysMap: {
        result: "Result",
        name: "Name",
        actionId: "ActionId",
      },
    },
    { additionalProperties: s.json() },
  );
