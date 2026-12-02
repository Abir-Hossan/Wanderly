import "server-only";

import { parseServerEnvironment } from "@/lib/validations/environment";

let serverEnvironment: ReturnType<typeof parseServerEnvironment> | undefined;

export function getServerEnvironment() {
  serverEnvironment ??= parseServerEnvironment(process.env);
  return serverEnvironment;
}
