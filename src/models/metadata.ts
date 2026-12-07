import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Metadata = {
  /**
   * The Amazon Resource Name (ARN) associated with the dataset. Currently, DataBrew only supports
   * ARNs from Amazon AppFlow.
   */
  sourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataSchema: Schema<Metadata> = s.object<Metadata>(
  {
    sourceArn: s.optional(s.string()),
    _keysMap: {
      sourceArn: "SourceArn",
    },
  },
  { additionalProperties: s.json() },
);
