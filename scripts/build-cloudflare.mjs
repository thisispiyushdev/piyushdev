import { cpSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
// Keep next dev and the Pages build isolated. Pages Functions owns /api/contact.
mkdirSync(".pages-build", { recursive: true });
const build = mkdtempSync(".pages-build/site-");
try {
  for (const file of ["src", "public", "tsconfig.json", "package.json", "postcss.config.js", "tailwind.config.js"]) {
    cpSync(file, join(build, file), {
      recursive: true,
      filter: path => resolve(path) !== resolve("src/app/api"),
    });
  }
  writeFileSync(join(build, "next.config.mjs"), `
    export default { output: "export", images: { unoptimized: true } };
  `);
  execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
    cwd: build, stdio: "inherit",
  });
  const output = join(build, "out");
  writeFileSync(join(output, "_routes.json"), JSON.stringify({
    version: 1, include: ["/api/contact"], exclude: [],
  }));
  rmSync(".pages-build/out", { recursive: true, force: true });
  renameSync(output, ".pages-build/out");
} finally {
  rmSync(build, { recursive: true, force: true });
}
