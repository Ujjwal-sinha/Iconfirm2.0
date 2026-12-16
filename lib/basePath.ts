/** Public site is served at https://iitrpr.ac.in/iconfirm */
export const basePath = "/iconfirm";

/** Prefix a root-relative path with the deployment base path. Safe to call twice. */
export function withBase(path: string) {
  if (!path.startsWith("/")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  if (path === "/") return basePath;
  return `${basePath}${path}`;
}

/** next/image does not add basePath to public files. */
export function asset(src: string) {
  return withBase(src);
}
