import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationModeSchema, type ValidationMode } from "./validation-mode.js";

export type ValidationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) for the ruleset to be validated in the profile job. The
   * TargetArn of the selected ruleset should be the same as the Amazon Resource Name (ARN) of the
   * dataset that is associated with the profile job.
   */
  rulesetArn: string;
  /**
   * Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined
   * in the selected ruleset.
   */
  validationMode?: ValidationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationConfigurationSchema: Schema<ValidationConfiguration> =
  s.object<ValidationConfiguration>(
    {
      rulesetArn: s.string(),
      validationMode: s.optional(s.lazy(() => validationModeSchema)),
      _keysMap: {
        rulesetArn: "RulesetArn",
        validationMode: "ValidationMode",
      },
    },
    { additionalProperties: s.json() },
  );
