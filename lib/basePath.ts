/**
 * IIT production is https://iitrpr.ac.in/iconfirm.
 * Local dev and the Vercel test site stay at the domain root.
 * next.config.ts sets NEXT_PUBLIC_BASE_PATH at build time.
 */
export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH === "/iconfirm" ? "/iconfirm" : "";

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
