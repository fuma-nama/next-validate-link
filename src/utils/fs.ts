import * as fs from "node:fs/promises";
import { glob } from "tinyglobby";

export function isDirExists(dir: string): Promise<boolean> {
  return fs
    .stat(dir)
    .then((res) => res.isDirectory())
    .catch(() => false);
}

export async function isFileExists(file: string) {
  try {
    await fs.access(file);
    return true;
  } catch (_error) {
    return false;
  }
}

/** the first matching route wins, so the order must not depend on the file system */
export async function globSorted(
  pattern: string,
  cwd: string,
): Promise<string[]> {
  return (await glob(pattern, { cwd })).sort();
}
