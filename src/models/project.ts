import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sampleSchema, type Sample } from "./sample.js";

export type Project = {
  /** The ID of the Amazon Web Services account that owns the project. */
  accountId?: string;
  /** The date and time that the project was created. */
  createDate?: Date;
  /** The Amazon Resource Name (ARN) of the user who crated the project. */
  createdBy?: string;
  /** The dataset that the project is to act upon. */
  datasetName?: string;
  /** The last modification date and time for the project. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) of the user who last modified the project. */
  lastModifiedBy?: string;
  /** The unique name of a project. */
  name: string;
  /** The name of a recipe that will be developed during a project session. */
  recipeName: string;
  /** The Amazon Resource Name (ARN) for the project. */
  resourceArn?: string;
  sample?: Sample;
  /** Metadata tags that have been applied to the project. */
  tags?: Record<string, string>;
  /** The Amazon Resource Name (ARN) of the role that will be assumed for this project. */
  roleArn?: string;
  /** The Amazon Resource Name (ARN) of the user that opened the project for use. */
  openedBy?: string;
  /** The date and time when the project was opened. */
  openDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSchema: Schema<Project> = s.object<Project>(
  {
    accountId: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    datasetName: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    lastModifiedBy: s.optional(s.string()),
    name: s.string(),
    recipeName: s.string(),
    resourceArn: s.optional(s.string()),
    sample: s.optional(s.lazy(() => sampleSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    roleArn: s.optional(s.string()),
    openedBy: s.optional(s.string()),
    openDate: s.optional(s.dateTime()),
    _keysMap: {
      accountId: "AccountId",
      createDate: "CreateDate",
      createdBy: "CreatedBy",
      datasetName: "DatasetName",
      lastModifiedDate: "LastModifiedDate",
      lastModifiedBy: "LastModifiedBy",
      name: "Name",
      recipeName: "RecipeName",
      resourceArn: "ResourceArn",
      sample: "Sample",
      tags: "Tags",
      roleArn: "RoleArn",
      openedBy: "OpenedBy",
      openDate: "OpenDate",
    },
  },
  { additionalProperties: s.json() },
);
