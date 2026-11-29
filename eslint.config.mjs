import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "_legacy/**", "studio/**", "lib/catalog/sanity.types.ts", "next-env.d.ts"] },
];

export default config;
