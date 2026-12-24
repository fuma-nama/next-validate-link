import * as path from "node:path";
import type { ScanOptions, ScanResult } from "@/scan";
import { globSorted } from "@/utils/fs";
import { populateToScanResult } from "./shared";

export async function scanURLs(options: ScanOptions = {}): Promise<ScanResult> {
  const ext = options.extensions ?? ["astro", "md", "mdx"];
  const cwd = options.cwd ?? process.cwd();

  async function getFiles() {
    const suffix = ext.length > 0 ? `.{${ext.join(",")}}` : "";

    const pagesFiles = await globSorted(
      `**/*${suffix}`,
      path.join(cwd, "src/pages"),
    );

    return pagesFiles.map((file) => {
      const parsed = path.parse(file);
      if (parsed.name === "index") return parsed.dir;

      return path.join(parsed.dir, parsed.name);
    });
  }

  const result: ScanResult = { urls: new Map(), fallbackUrls: [] };
  const files = options.pages ?? (await getFiles());

  for (const file of files) {
    populateToScanResult(file, options, result);
  }

  return result;
}
