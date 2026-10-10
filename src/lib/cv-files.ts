import { statSync } from "node:fs";
import path from "node:path";
import { cvs, type CvFile } from "@/content/site";

const formatSize = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`);

/** The CV list with each file's real size, read at build time (server only) so it can never go stale. */
export function getCvFiles(): CvFile[] {
  return cvs.map(cv => ({
    label: cv.label,
    href: cv.href,
    size: formatSize(statSync(path.join(process.cwd(), "public", cv.href)).size),
  }));
}
