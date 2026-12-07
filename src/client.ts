import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Datasets } from "./resources/datasets.js";
import { Jobs } from "./resources/jobs.js";
import { ProfileJobs } from "./resources/profile-jobs.js";
import { Projects } from "./resources/projects.js";
import { RecipeJobs } from "./resources/recipe-jobs.js";
import { Recipes } from "./resources/recipes.js";
import { Recipeversions } from "./resources/recipeversions.js";
import { Rulesets } from "./resources/rulesets.js";
import { Schedules } from "./resources/schedules.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Glue DataBrew. 5 operation(s).
 */
export class AmazonGlueDatabrewClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #datasets?: Datasets;
  #jobs?: Jobs;
  #profileJobs?: ProfileJobs;
  #projects?: Projects;
  #recipeJobs?: RecipeJobs;
  #recipes?: Recipes;
  #recipeversions?: Recipeversions;
  #rulesets?: Rulesets;
  #schedules?: Schedules;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_GLUE_DATABREW_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonGlueDatabrewClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get datasets(): Datasets {
    return (this.#datasets ??= new Datasets(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get profileJobs(): ProfileJobs {
    return (this.#profileJobs ??= new ProfileJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get projects(): Projects {
    return (this.#projects ??= new Projects(this.#rawClient, this.#servers, this.#auth));
  }

  get recipeJobs(): RecipeJobs {
    return (this.#recipeJobs ??= new RecipeJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get recipes(): Recipes {
    return (this.#recipes ??= new Recipes(this.#rawClient, this.#servers, this.#auth));
  }

  get recipeversions(): Recipeversions {
    return (this.#recipeversions ??= new Recipeversions(this.#rawClient, this.#servers, this.#auth));
  }

  get rulesets(): Rulesets {
    return (this.#rulesets ??= new Rulesets(this.#rawClient, this.#servers, this.#auth));
  }

  get schedules(): Schedules {
    return (this.#schedules ??= new Schedules(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
