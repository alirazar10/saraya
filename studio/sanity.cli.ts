import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "y28vdto3",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // `npm run deploy` publishes the Studio at https://<studioHost>.sanity.studio
  studioHost: "saraya",
  deployment: { appId: "wriaq3rkhtoqxgp2qfsm98cl" },
  // `npm run typegen` types the website's GROQ queries (defined with defineQuery in ../lib).
  typegen: {
    path: "../lib/**/*.{ts,tsx}",
    schema: "schema.json",
    generates: "../lib/catalog/sanity.types.ts",
    overloadClientMethods: true,
  },
});
