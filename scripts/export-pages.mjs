import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const clientDir = join(projectRoot, "dist/client");
const serverDir = join(projectRoot, "dist/server");
const outputDir = join(projectRoot, "pages-dist");
const basePath = process.env.GITHUB_PAGES_BASE_PATH ?? "/getx-website";
const origin = "https://kivers666.github.io";

const routes = [
  "/",
  "/about",
  "/news",
  "/products/equipment",
  "/products/spaces",
];

const routePatterns = [
  "/explore/:slug",
  "/join/:slug",
  "/news/:slug",
  "/news/category/:category",
  "/stores/:slug",
];

const workerUrl = pathToFileURL(join(serverDir, "index.js"));
workerUrl.searchParams.set("static-export", String(Date.now()));
const { default: worker } = await import(workerUrl.href);

const runtimeEnv = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};
const runtimeContext = {
  waitUntil() {},
  passThroughOnException() {},
};

// Resolve the same dynamic paths the application declares in generateStaticParams.
const { prerenderSecret } = JSON.parse(await readFile(join(serverDir, "vinext-server.json"), "utf8"));
if (!prerenderSecret) throw new Error("Build the site before exporting GitHub Pages.");
const previousPrerender = process.env.VINEXT_PRERENDER;
process.env.VINEXT_PRERENDER = "1";
try {
  for (const pattern of routePatterns) {
    const [prefix, parameter] = pattern.split(":");
    const url = new URL(`${basePath}/__vinext/prerender/static-params`, origin);
    url.searchParams.set("pattern", pattern);
    const response = await worker.fetch(
      new Request(url, { headers: { "x-vinext-prerender-secret": prerenderSecret } }),
      runtimeEnv,
      runtimeContext,
    );
    if (!response.ok) throw new Error(`Could not resolve routes for ${pattern}: ${response.status}`);
    const params = await response.json();
    if (!Array.isArray(params)) throw new Error(`Missing generateStaticParams for ${pattern}`);
    for (const entry of params) {
      const value = entry[parameter];
      if (typeof value !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
        throw new Error(`Invalid ${parameter} for ${pattern}`);
      }
      routes.push(`${prefix}${value}`);
    }
  }
} finally {
  if (previousPrerender === undefined) delete process.env.VINEXT_PRERENDER;
  else process.env.VINEXT_PRERENDER = previousPrerender;
}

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

let homepage = "";

for (const route of routes) {
  const requestPath = `${basePath}${route === "/" ? "" : route}` || "/";
  const response = await worker.fetch(
    new Request(new URL(requestPath, origin), {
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
