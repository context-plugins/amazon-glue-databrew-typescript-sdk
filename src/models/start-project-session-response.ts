import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartProjectSessionResponse = {
  /** The name of the project to be acted upon. */
  name: string;
  /** A system-generated identifier for the session. */
  clientSessionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startProjectSessionResponseSchema: Schema<StartProjectSessionResponse> =
  s.object<StartProjectSessionResponse>(
    {
      name: s.string(),
      clientSessionId: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        clientSessionId: "ClientSessionId",
      },
    },
    { additionalProperties: s.json() },
  );
