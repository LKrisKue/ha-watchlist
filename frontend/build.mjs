/* Builds panel and card into custom_components/watchlist/frontend/.
 * The results belong in the repository: the Marketplace (HACS) downloads them unchanged.
 * The version comes from manifest.json. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const component = "../custom_components/watchlist";
const { version } = JSON.parse(readFileSync(here(`${component}/manifest.json`), "utf8"));

const options = {
  absWorkingDir: here("."),
  entryPoints: { "watchlist-panel": "src/panel/index.ts", "watchlist-card": "src/card/index.ts" },
  outdir: here(`${component}/frontend`),
  bundle: true,
  format: "esm",
  target: "es2021",
  minify: true,
  charset: "utf8",
  legalComments: "eof",
  define: { __VERSION__: JSON.stringify(version) },
  banner: { js: "/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */" },
  logLevel: "info",
};

if (process.argv.includes("--watch")) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
