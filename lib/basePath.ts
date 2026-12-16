/**
 * Production is https://iitrpr.ac.in/iconfirm.
 * Local `next dev` stays at http://localhost:3000/.
 */
export const basePath = process.env.NODE_ENV === "production" ? "/iconfirm" : "";

/** Prefix a root-relative path. No-op in local development. */
export function withBase(path: string) {
  if (!basePath || !path.startsWith("/")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  if (path === "/") return basePath;
  return `${basePath}${path}`;
}

/** next/image does not add basePath to public files. */
export function asset(src: string) {
  return withBase(src);
}
