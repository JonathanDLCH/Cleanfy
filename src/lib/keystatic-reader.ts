import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

export const reader = createReader(process.cwd(), keystaticConfig);

export async function readSingleton<T>(
  content: Promise<T | null>,
  name: string,
): Promise<T> {
  const singleton = await content;
  if (!singleton) {
    throw new Error(`Keystatic content for "${name}" is missing.`);
  }
  return singleton;
}
