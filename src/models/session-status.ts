import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the current state of the session: PROVISIONING - allocating resources for the session.
 * INITIALIZING - getting the session ready for first use. ASSIGNED - the session is ready for use.
 */
export const SessionStatus = {
  Assigned: "ASSIGNED",
  Failed: "FAILED",
  Initializing: "INITIALIZING",
  Provisioning: "PROVISIONING",
  Ready: "READY",
  Recycling: "RECYCLING",
  Rotating: "ROTATING",
  Terminated: "TERMINATED",
  Terminating: "TERMINATING",
  Updating: "UPDATING",
} as const;
export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus] | (string & {});

export const sessionStatusSchema: EnumSchema<SessionStatus> = s.enumOf<SessionStatus>(SessionStatus);
