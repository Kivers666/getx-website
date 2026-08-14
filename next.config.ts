import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // GitHub project sites are served below /getx-website. Keep local previews
  // at the domain root while generating correct runtime and asset URLs for
  // the public prototype build.
  basePath: isGitHubPagesBuild ? "/getx-website" : "",
};

export default nextConfig;
