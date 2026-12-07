import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleSchema, type Sample } from "./sample.js";
import { sessionStatusSchema, type SessionStatus } from "./session-status.js";

export type DescribeProjectResponse = {
  /** The date and time that the project was created. */
  createDate?: Date;
  /** The identifier (user name) of the user who created the project. */
  createdBy?: string;
  /** The dataset associated with the project. */
  datasetName?: string;
  /** The date and time that the project was last modified. */
  lastModifiedDate?: Date;
  /** The identifier (user name) of the user who last modified the project. */
  lastModifiedBy?: string;
  /** The name of the project. */
  name: string;
  /** The recipe associated with this job. */
  recipeName?: string;
  /** The Amazon Resource Name (ARN) of the project. */
  resourceArn?: string;
  sample?: Sample;
  /**
   * The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the
   * job.
   */
  roleArn?: string;
  /** Metadata tags associated with this project. */
  tags?: Record<string, string>;
  /**
   * Describes the current state of the session: PROVISIONING - allocating resources for the
   * session. INITIALIZING - getting the session ready for first use. ASSIGNED - the session is
   * ready for use.
   */
  sessionStatus?: SessionStatus;
  /** The identifier (user name) of the user that opened the project for use. */
  openedBy?: string;
  /** The date and time when the project was opened. */
  openDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProjectResponseSchema: Schema<DescribeProjectResponse> =
  s.object<DescribeProjectResponse>(
    {
      createDate: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      datasetName: s.optional(s.string()),
      lastModifiedDate: s.optional(s.dateTime()),
      lastModifiedBy: s.optional(s.string()),
      name: s.string(),
      recipeName: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      sample: s.optional(s.lazy(() => sampleSchema)),
      roleArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      sessionStatus: s.optional(s.lazy(() => sessionStatusSchema)),
      openedBy: s.optional(s.string()),
      openDate: s.optional(s.dateTime()),
      _keysMap: {
        createDate: "CreateDate",
        createdBy: "CreatedBy",
        datasetName: "DatasetName",
        lastModifiedDate: "LastModifiedDate",
        lastModifiedBy: "LastModifiedBy",
        name: "Name",
        recipeName: "RecipeName",
        resourceArn: "ResourceArn",
        sample: "Sample",
        roleArn: "RoleArn",
        tags: "Tags",
        sessionStatus: "SessionStatus",
        openedBy: "OpenedBy",
        openDate: "OpenDate",
      },
    },
    { additionalProperties: s.json() },
  );
