import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedStatisticsSchema, type AllowedStatistics } from "./allowed-statistics.js";

export type EntityDetectorConfiguration = {
  /**
   * Entity types to detect. Can be any of the following: USA_SSN EMAIL USA_ITIN USA_PASSPORT_NUMBER
   * PHONE_NUMBER USA_DRIVING_LICENSE BANK_ACCOUNT CREDIT_CARD IP_ADDRESS MAC_ADDRESS USA_DEA_NUMBER
   * USA_HCPCS_CODE USA_NATIONAL_PROVIDER_IDENTIFIER USA_NATIONAL_DRUG_CODE
   * USA_HEALTH_INSURANCE_CLAIM_NUMBER USA_MEDICARE_BENEFICIARY_IDENTIFIER USA_CPT_CODE PERSON_NAME
   * DATE The Entity type group USA_ALL is also supported, and includes all of the above entity
   * types except PERSON_NAME and DATE.
   */
  entityTypes: string[];
  /**
   * Configuration of statistics that are allowed to be run on columns that contain detected
   * entities. When undefined, no statistics will be computed on columns that contain detected
   * entities.
   */
  allowedStatistics?: AllowedStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityDetectorConfigurationSchema: Schema<EntityDetectorConfiguration> =
  s.object<EntityDetectorConfiguration>(
    {
      entityTypes: s.array(s.string()),
      allowedStatistics: s.optional(s.array(s.lazy(() => allowedStatisticsSchema))),
      _keysMap: {
        entityTypes: "EntityTypes",
        allowedStatistics: "AllowedStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
