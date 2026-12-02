const origin = "https://wanderly.invalid";
const fallback = "/profile";
const authPaths = new Set(["/login", "/sign-in", "/register", "/forgot-password", "/reset-password"]);

function hasUnsafePathCharacters(path: string) {
  return Array.from(path).some((character) => character === "\\" || character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127);
}

export function customerReturnPath(value: string | undefined) {
  if (!value?.startsWith("/") || value.startsWith("//") || hasUnsafePathCharacters(value)) return fallback;
  try {
    const url = new URL(value, origin);
    const path = decodeURIComponent(url.pathname);
    if (url.origin !== origin || path.startsWith("//") || hasUnsafePathCharacters(path)) return fallback;
    if (authPaths.has(path.replace(/\/+$/, ""))) return fallback;
    return url.pathname + url.search + url.hash;
  } catch {
    return fallback;
  }
}
