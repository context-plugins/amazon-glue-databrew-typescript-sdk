import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatetimeOptions = {
  /**
   * Required option, that defines the datetime format used for a date parameter in the Amazon S3
   * path. Should use only supported datetime specifiers and separation characters, all literal a-z
   * or A-Z characters should be escaped with single quotes. E.g. "MM.dd.yyyy-'at'-HH:mm".
   */
  format: string;
  /**
   * Optional value for a timezone offset of the datetime parameter value in the Amazon S3 path.
   * Shouldn't be used if Format for this parameter includes timezone fields. If no offset
   * specified, UTC is assumed.
   */
  timezoneOffset?: string;
  /**
   * Optional value for a non-US locale code, needed for correct interpretation of some date
   * formats.
   */
  localeCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datetimeOptionsSchema: Schema<DatetimeOptions> = s.object<DatetimeOptions>(
  {
    format: s.string(),
    timezoneOffset: s.optional(s.string()),
    localeCode: s.optional(s.string()),
    _keysMap: {
      format: "Format",
      timezoneOffset: "TimezoneOffset",
      localeCode: "LocaleCode",
    },
  },
  { additionalProperties: s.json() },
);
