import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const clientDir = join(projectRoot, "dist/client");
const outputDir = join(projectRoot, "pages-dist");
const basePath = process.env.GITHUB_PAGES_BASE_PATH ?? "/getx-website";

const routes = [
  "/",
  "/about",
  "/products/equipment",
  "/products/spaces",
  "/stores/beijing-haidian",
  "/stores/zibo-1",
  "/stores/zibo-2",
  "/stores/weihai",
  "/stores/jinan-shanda",
  "/stores/jilin",
  "/stores/wuhan-fuhua",
];

const workerUrl = pathToFileURL(join(projectRoot, "dist/server/index.js"));
workerUrl.searchParams.set("static-export", String(Date.now()));
const { default: worker } = await import(workerUrl.href);

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(clientDir, outputDir, { recursive: true });

// vinext stores framework assets below the configured base path. GitHub
// Pages already mounts the deployment artifact at that path, so flatten the
// framework directory once to avoid duplicating /getx-website in the URL.
if (basePath) {
  const prefixedAssetsDir = join(outputDir, basePath.slice(1));
  await cp(join(prefixedAssetsDir, "_next"), join(outputDir, "_next"), { recursive: true });
  await rm(prefixedAssetsDir, { recursive: true, force: true });
}

const runtimeEnv = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};
const runtimeContext = {
  waitUntil() {},
  passThroughOnException() {},
};

let homepage = "";

for (const route of routes) {
  const requestPath = `${basePath}${route === "/" ? "" : route}` || "/";
  const response = await worker.fetch(
    new Request(`https://kivers666.github.io${requestPath}`, {
      headers: {
        accept: "text/html",
        host: "kivers666.github.io",
        "x-forwarded-host": "kivers666.github.io",
        "x-forwarded-proto": "https",
      },
    }),
    runtimeEnv,
    runtimeContext,
  );

  if (!response.ok) {
    throw new Error(`Static export failed for ${route}: ${response.status}`);
  }

  const html = await response.text();
  const target = route === "/" ? join(outputDir, "index.html") : join(outputDir, route.slice(1), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);

  if (route === "/") homepage = html;
}

await writeFile(join(outputDir, ".nojekyll"), "");
await writeFile(join(outputDir, "404.html"), homepage);

console.log(`Exported ${routes.length} routes to ${outputDir}`);
