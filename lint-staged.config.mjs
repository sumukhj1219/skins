import path from "node:path";

const web = path.resolve("apps/web");

export default {
  "*.{js,mjs,ts,tsx,json,css,md,yml,yaml}": "prettier --write --ignore-unknown",
  "apps/web/**/*.{ts,tsx}": (files) =>
    `pnpm --dir ${web} exec eslint --fix --max-warnings 0 ${files.map((f) => JSON.stringify(f)).join(" ")}`,
};
