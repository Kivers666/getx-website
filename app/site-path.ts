const basePath = import.meta.env.VITE_GETX_BASE_PATH ?? "";

export function sitePath(path: string) {
  if (!basePath || !path.startsWith("/") || path.startsWith(`${basePath}/`) || path === basePath) {
    return path;
  }

  return `${basePath}${path}`;
}
