import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescriptConfig from "eslint-config-next/typescript";

/** eslint-config-next v16 ships native flat configs — no FlatCompat needed. */
const config = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "public/**"],
  },
  ...coreWebVitals,
  ...typescriptConfig,
  {
    // eslint-plugin-react's auto-detection calls an ESLint 9 context API that
    // ESLint 10 removed. Declaring the version outright skips that code path.
    settings: { react: { version: "19.2" } },
  },
];

export default config;
