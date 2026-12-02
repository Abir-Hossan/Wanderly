const origin = "https://wanderly.invalid";

export function customerReturnPath(value: string | undefined) {
  if (!value?.startsWith("/") || value.startsWith("//")) return "/profile";
  try {
    const url = new URL(value, origin);
    if (url.origin === origin && !url.pathname.startsWith("//") && !["/login", "/sign-in", "/register"].includes(url.pathname)) {
      return url.pathname + url.search + url.hash;
    }
  } catch {
    return "/profile";
  }
  return "/profile";
}
